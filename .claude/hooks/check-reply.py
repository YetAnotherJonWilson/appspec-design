#!/usr/bin/env python3
"""Stop hook: check the final message of a turn against the standing writing rules.

Reads the hook JSON on stdin, finds the last assistant text after the last user
entry in the transcript, and blocks the stop (asking for a rewrite) when a rule is
broken. Rules come from the memory files under ~/.claude/projects/<this project>/memory/.

Escape hatch: a message whose first line starts with "Long answer" skips the word
limit (rulings and findings are allowed to tell the story), but not the wording rules.
"""
import json, os, re, sys

WORD_LIMIT = 120
MAX_BLOCKS_PER_TURN = 2   # after this many rewrites, let the message through
HERE = os.path.dirname(os.path.abspath(__file__))
JARGON_FILE = os.path.join(HERE, "jargon.txt")


def main():
    try:
        hook = json.load(sys.stdin)
    except Exception:
        return
    path = hook.get("transcript_path")
    if not path or not os.path.exists(path):
        return
    text, turn_key = final_message(path)
    if not text:
        return

    problems = check(text)
    if not problems:
        return

    # Loop guard: allow the message through after MAX_BLOCKS_PER_TURN rewrites.
    state = os.path.join(os.path.dirname(path), ".check-reply-state")
    count = 0
    try:
        with open(state) as f:
            k, c = f.read().split("\t")
            if k == turn_key:
                count = int(c)
    except Exception:
        pass
    if count >= MAX_BLOCKS_PER_TURN:
        print(json.dumps({"systemMessage": "reply check: still failing after rewrites, letting it through: " + "; ".join(problems)}))
        return
    with open(state, "w") as f:
        f.write(f"{turn_key}\t{count + 1}")

    reason = (
        "Your final message breaks the standing writing rules (memory: short-answers-by-default, "
        "plain-language-questions, avoid-repo-grown-jargon). Rewrite it and send it again, shorter and plainer. "
        "Problems: " + "; ".join(problems) + ". "
        "If the message genuinely needs the full story (a ruling or a finding), begin its first line with "
        "'Long answer:' to lift the word limit only; the wording rules still apply."
    )
    print(json.dumps({"decision": "block", "reason": reason}))


def final_message(path):
    """Return (text of the assistant text blocks after the last user entry, key for this turn)."""
    texts, last_user_uuid = [], ""
    with open(path, encoding="utf-8", errors="replace") as f:
        for line in f:
            line = line.strip()
            if not line:
                continue
            try:
                o = json.loads(line)
            except Exception:
                continue
            t = o.get("type")
            if o.get("isSidechain"):
                continue
            if t == "user":
                texts = []
                last_user_uuid = o.get("uuid", "")
            elif t == "assistant":
                content = (o.get("message") or {}).get("content")
                if isinstance(content, str):
                    texts.append(content)
                elif isinstance(content, list):
                    for b in content:
                        if b.get("type") == "text" and b.get("text"):
                            texts.append(b["text"])
    return "\n\n".join(texts).strip(), last_user_uuid


def strip_code(text):
    text = re.sub(r"```.*?```", " ", text, flags=re.S)
    return re.sub(r"`[^`\n]*`", " ", text)


def check(text):
    problems = []
    first = text.lstrip().splitlines()[0] if text.strip() else ""
    long_answer = first.lower().startswith("long answer")
    prose = strip_code(text)

    words = len(prose.split())
    if not long_answer and words > WORD_LIMIT:
        problems.append(f"{words} words, limit {WORD_LIMIT}")

    lines = prose.splitlines()
    if any(re.match(r"\s*#{1,6}\s", l) for l in lines):
        problems.append("markdown header")
    if any(re.match(r"\s*(?:[-*+]|\d+[.)])?\s*\*\*", l) for l in lines):
        problems.append("bold lead-in")
    if re.search(r"load-bearing", prose, re.I):
        problems.append("'load-bearing'")
    if noun_ask(prose):
        problems.append("'ask' used as a noun (say 'question')")
    if re.search(r"[→⇒]|(?<![-=])(?:->|=>)", prose):
        problems.append("arrow")
    if "—" in prose:
        problems.append("em-dash")
    ids = [m.group(0) for m in re.finditer(r"(?<!\()\b(?:T\d+|DQ-\d+|OQ-[\w-]+|P\d+)\b(?!\))", prose)]
    if ids:
        problems.append("bare id without a plain name before it in parentheses: " + ", ".join(sorted(set(ids))[:5]))
    problems += jargon(prose)
    return problems


NOT_NOUN_BEFORE_ASK = {"will", "would", "can", "could", "should", "must", "may", "might", "to", "not",
                       "never", "always", "also", "then", "users", "people", "we", "you", "they", "i", "who",
                       "wizard", "it", "he", "she", "agents", "agent", "session"}


def noun_ask(prose):
    pat = (r"\b(?:the|an|this|that|its|his|her|their|our|your|my|one|each|every)\s+(?:([\w-]+)\s+){0,2}ask\b"
           r"(?=\s*(?:[.,;:?!)\"']|is\b|was\b|were\b|of\b|from\b|about\b|in\b|on\b|that\b))")
    for m in re.finditer(pat, prose, re.I):
        before = re.findall(r"[\w-]+", m.group(0))[-2].lower()
        if before not in NOT_NOUN_BEFORE_ASK:
            return True
    return bool(re.search(r"\w's\s+ask\b", prose, re.I))


def jargon(prose):
    out = []
    try:
        with open(JARGON_FILE) as f:
            for raw in f:
                raw = raw.strip()
                if not raw or raw.startswith("#"):
                    continue
                label, _, pattern = raw.partition("\t")
                if pattern and re.search(pattern, prose, re.I):
                    out.append(f"jargon: {label}")
    except FileNotFoundError:
        pass
    return out


if __name__ == "__main__":
    main()

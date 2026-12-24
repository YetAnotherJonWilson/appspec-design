#!/bin/sh
# Scenarios check — holds notes/scenarios.md to the mockup catalog (Appendix B's third table,
# builder/ui-spec.md) and to the files in mockups/.
#
#   scripts/check-scenarios.sh
#
# Fails when a step's cells cannot be read, when a step names a mockup that the catalog does
# not hold or that is not in mockups/, or when it cites a § 1 or § 7 item the spec does not
# have. A step that uses a mockup the catalog marks replaced or rejected is printed as a NOTE
# and does not fail, since a walk may show an old drawing on purpose.
#
# The reading is done by the dashboard's own readers, so the check and the page cannot
# disagree about what the file says.

cd "$(dirname "$0")/.." || exit 1
exec node dashboard/check/scenarios.mjs

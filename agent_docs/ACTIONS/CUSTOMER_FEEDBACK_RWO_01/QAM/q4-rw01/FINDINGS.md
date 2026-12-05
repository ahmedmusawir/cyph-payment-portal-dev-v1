# Q4 findings

## T1-F-01 — repair holds

The bound OwedBook build reproduces TS2344 only with webpack. Both repaired build commands exit 0 and all repaired route exports are allowed. Same helper body, moved out of the route.

## T1-F-02 — repair holds for confirmation console request logging

Production and development app logs each emitted zero request lines carrying the confirmation query in the exercised repaired paths. Development trace occurrences remain recorded separately. Hosting-platform request logs are unverified.

## T1-F-03 — broader V-11 development handoff log observation

V-11 saw 4 app log lines with sensitive-shaped query fields. They came from the development handoff request logger. See the count-only authorize and callback records. The handoff and trace observations are outside the confirmation-console repair scope. QA Lead disposition requested.

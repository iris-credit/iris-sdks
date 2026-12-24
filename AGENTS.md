# Agent rules

Rules this repo's code and public copy must follow.

## Tooling and math

- Keep CI Foundry pinned to v1.10.1 (1.11.0 fails a fork test); check devnet `replay.sh` and tests before bumping.
- SDK `SparkLendMath` follows Pool revision 4: compare against v1.0.0/Sourcify, not HEAD (revision 5 flips rounding). There is no revision guard; support revision 5 only as a separate variant.

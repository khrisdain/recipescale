# recipescale

Scales recipes and builds shopping lists for the Maple Street community kitchen (Node.js, no dependencies).

```
npm test
```

## Rules

1. Supports **Node.js 20, 22 and 24** (the kitchen tablet runs Node 20).
2. Scaled amounts keep **2 decimal places**. Half a teaspoon is still half a teaspoon.
3. Every change reaches `main` through a pull request with passing tests.
4. Versions are published to **GitHub Packages** when a release is published, and the release tag must match the version in `package.json`.

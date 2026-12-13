# password-strength-zh

Score a password (0-100) and get improvement suggestions in
Traditional Chinese. Runs locally; the password never leaves the device.
No network, no dependencies.

```js
import { checkPassword } from 'password-strength-zh';
checkPassword('abc');
// { score: ..., level: '太弱', entropyBits: ...,
//   suggestions: ['長度至少 8 個字元，12 個以上更好', ...] }
```

Checks length, character variety, common passwords, repeated characters,
and sequences like `123` / `abc`.

## Test

```bash
npm test
```

## License

MIT

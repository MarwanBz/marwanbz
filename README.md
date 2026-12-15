<h1 align="center">Marwan Baz</h1>

<p align="center">
  Techie. I write programs in TypeScript.
  <br />
  <a href="https://marwan.bazstudio.dev">marwan.bazstudio.dev</a>
</p>

---

I'm a techie who writes programs in TypeScript. I build web apps with React and Next.js. When I'm not coding I'm probably trying some OS or software just for the fun of it, and from time to time I do some OSS: issues, enhancements, PRs.

## TypeScript utility types, as I remember them

I keep forgetting these, so I wrote the short version.

- `Partial` / `Required` — every key optional / every key required
- `Pick` / `Omit` — keep these keys / drop these keys
- `Exclude` / `Extract` — drop these union members / keep these union members
- `Record` — these keys, one value type
- `Readonly` — lock the keys
- `Parameters` / `ReturnType` — what goes in / what comes out
- `Awaited` — unwrap the promise
- `NonNullable` — no null, no undefined

**Pick keeps, Omit drops. Extract keeps, Exclude drops.** The rest say what they do.

```ts
type User = { id: number; name: string; password: string }

type PublicUser = Omit<User, 'password'>           // drop a key
type NamePatch = Partial<Pick<User, 'name'>>       // keep a key, make it optional

type Role = 'admin' | 'editor' | 'guest'
type Staff = Exclude<Role, 'guest'>                // drop a union member

type LoadedUser = Awaited<ReturnType<typeof loadUser>> // unwrap an async return
```

## Stack

TypeScript · JavaScript · React · Next.js · Node.js · Express · PostgreSQL · Prisma · React Native · Expo · Tailwind CSS

## Elsewhere

[Website](https://marwan.bazstudio.dev) · [LinkedIn](https://linkedin.com/in/marwanbz) · [Email](mailto:marouane.bazghifan@gmail.com) · [CV](https://drive.google.com/file/d/1EDrEKGQdEKTJzoNCJ-BiFzIWMV5UMSz9/view?usp=sharing)

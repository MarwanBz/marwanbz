# Marwan Baz

I'm a techie who writes programs in TypeScript. When I'm not coding, I'm probably trying out an OS or some new software just for fun.

[marwan.bazstudio.dev](https://marwan.bazstudio.dev)

## Stack ⚙️

```ts
type Stack = {
  languages: 'TypeScript' | 'JavaScript' | 'HTML5' | 'CSS3' | 'SCSS'
  web: 'React' | 'Next.js' | 'Tailwind CSS' | 'Shadcn' | 'NextUI'
  backend: 'Node.js' | 'Express.js' | 'PostgreSQL' | 'Prisma ORM' | 'Supabase'
  mobile: 'React Native' | 'Expo'
  learning: 'NestJS' | 'Spanish'
}
```

## Me, as types 🧬

```ts
type Oses = 'Windows' | 'Kali' | 'Ubuntu' | 'macOS'

type Tried = Exclude<Oses, 'macOS'>
type Home = Extract<Oses, 'macOS'>

type Learning = 'NestJS' | 'Spanish ¡Hola Madrid!'
type Status = 'pending' | 'building' | 'launched'
type Startup = Promise<Status>
type Outcome = Awaited<Startup>

const brain = 'cooking, learning, figuring out'
```

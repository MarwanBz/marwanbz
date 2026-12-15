## Stack ⚙️

```ts
type Stack = {
  languages: 'TypeScript' | 'JavaScript' | 'HTML5' | 'CSS3' | 'SCSS'
  web: 'React' | 'Next.js' | 'Tailwind CSS' | 'Shadcn' | 'NextUI'
  backend: 'Node.js' | 'Express.js' | 'PostgreSQL' | 'Prisma ORM' | 'Supabase'
  mobile: 'React Native' | 'Expo'
  learning: 'NestJS' | 'Spanish' // 📚 ¡Hola Madrid!
}
```

## Me, as types 🧬

```ts
type Oses = 'Windows' | 'Kali' | 'Ubuntu' | 'macOS'

type Tried = Exclude<Oses, 'macOS'> // 🧪 Windows, Kali, Ubuntu
type Home = Extract<Oses, 'macOS'> // 🏠 the one that stuck

type Learning = 'NestJS' | 'Spanish ¡Hola Madrid!' // 📚 never done
type Status = 'pending' | 'building' | 'launched'
type Startup = Promise<Status> // 🍳 something is cooking
type Outcome = Awaited<Startup> // ⏳ still pending

const brain = 'cooking, learning, figuring out' // 🧠 never idle
```

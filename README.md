# Dog Query App
YouTube Link: https://youtu.be/arCkFm6j03Y
A React app that lets you explore dog breeds, groups, and facts using live data from the DOG API. It can be used to find info on dog breeds and what grouping they belong to.

## What it does

- **Browse dog breeds** — displays all breeds in a two-column paginated list with 20 per page. You can search by name to filter the list down instantly.
- **Breed details** — click any breed to see its description, group, life expectancy, weight range, and whether it's hypoallergenic.
- **Dog facts** — shows a random dog fact each time you hit the "Get New Fact" button.
- **Dog groups** — lists all AKC breed groups. Click a group to expand it and see every breed that belongs to it.

## Tech used

- [React 19](https://react.dev) — UI
- [TanStack Query v5](https://tanstack.com/query) — data fetching and caching
- [Vite](https://vite.dev) — dev server and build tool
- [Dog API](https://dogapi.dog) — free public API for all the dog data

## How to run it

Make sure you have [Node.js](https://nodejs.org) installed (v18 or newer recommended).

**1. Install dependencies**

```bash
npm install
```

**2. Start the development server**

```bash
npm run dev
```

Then open your browser and go to `http://localhost:5173`.

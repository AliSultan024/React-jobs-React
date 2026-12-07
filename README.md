# React-jobs-React
A React job board with job browsing, detail pages, and a mock REST API. Built with Vite, React Router, and Tailwind CSS.

# React Jobs

A job board web app built with React. Developers can browse React job listings and view details for each position, and employers can add new listings.

## Features

- **Home page** with a hero banner, "For Developers" / "For Employers" cards, and the 3 most recent jobs
- **Browse all jobs** in a responsive grid, with an expandable description on each card
- **Job detail page** showing the job info, salary, location, and company contact details
- **Loading spinner** while jobs are fetched
- **Custom 404 page** for unknown routes
- **Responsive design** with a mobile-friendly navbar and layout

### In progress

- Add Job form
- Edit Job and Delete Job

## Tech Stack

- [React](https://react.dev/) with [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) (`createBrowserRouter` with data loaders)
- [Tailwind CSS](https://tailwindcss.com/) v4
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Spinners](https://www.davidhu.io/react-spinners/)
- [JSON Server](https://github.com/typicode/json-server) as a mock REST API

## Project Structure

```
src/
├── components/   # Navbar, Hero, HomeCards, JobListings, JobListing, Spinner, ...
├── Layouts/      # MainLayout (navbar + page outlet)
├── Pages/        # HomePage, JobsPage, JobPage, AddJobPage, NotFoundPage
├── assets/       # Images (logo)
├── App.jsx       # Route definitions
└── main.jsx      # App entry point
jobs.json         # Mock database
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
```

### Run the app

Start the mock API in one terminal:

```bash
npm run server
```

Start the dev server in another:

```bash
npm run dev
```

Then open http://localhost:5173.

> Add these scripts to `package.json` if you don't have them yet:
> `"server": "json-server --watch jobs.json --port 8000"`
> Vite also needs a proxy that forwards `/api` to `http://localhost:8000`.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/jobs` | Browse all jobs |
| `/jobs/:id` | Job details |
| `/add-job` | Add a job |
| `*` | 404 Not Found |

## Roadmap

- [ ] Finish the Add Job form (POST to the API)
- [ ] Edit Job page (PUT)
- [ ] Delete Job (DELETE) with confirmation
- [ ] Search and filter by job type or location
- [ ] Toast notifications

## License

MIT

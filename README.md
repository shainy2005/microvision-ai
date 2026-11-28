# MicroVision AI
### AI-Assisted SEM Analysis of Composite Materials

MicroVision AI is a web-based platform designed to support the analysis of Scanning Electron Microscope (SEM) images of composite materials.

The platform provides an interface for uploading and managing SEM images, viewing analysis results, and accessing reports. It aims to make microscopic material analysis more accessible through an organized and user-friendly digital workflow.

## Overview

Composite materials can contain microscopic defects that affect their strength, durability, and reliability. Examining SEM images manually can be time-consuming and may require specialized expertise.

MicroVision AI aims to simplify this process by providing a web-based interface for SEM image analysis and presenting the resulting information in a structured format.

## Key Features

- **User Authentication:** Secure user sign-in and account management using Supabase.
- **Dashboard:** Centralized workspace for accessing analysis features and recent activity.
- **SEM Image Analysis:** Interface for submitting SEM images for analysis.
- **Analysis History:** Access previously performed analyses.
- **Results Visualization:** View available analysis results in an organized format.
- **Reports:** Access and manage analysis reports.
- **Responsive Interface:** Clean, modern interface designed for convenient navigation.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React | User interface development |
| TypeScript | Type-safe development |
| Tailwind CSS | Styling and responsive design |
| Supabase | Authentication and database services |
| Vercel | Frontend deployment |

## Project Structure

```text
microvision-ai/
├── public/              # Static assets and images
├── src/
│   ├── app/
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── analyze/
│   │   ├── analysis/
│   │   ├── history/
│   │   └── reports/
│   ├── components/      # Reusable UI components
│   └── lib/             # Supabase and utility functions
├── package.json
├── next.config.ts
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project

### Installation

1. Clone the repository:

```bash
git clone https://github.com/shainy2005/microvision-ai.git
```

2. Navigate to the project directory:

```bash
cd microvision-ai
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env.local` file in the project root and configure your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

5. Start the development server:

```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

The application requires the following environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

Do not commit private credentials, service-role keys, or other secrets to the repository.

## Deployment

The frontend can be deployed using [Vercel](https://vercel.com/). Configure the required environment variables in the deployment settings before building the application.

## Project Status

This repository contains the MicroVision AI web frontend. The application is being developed as part of an undergraduate engineering major project.

## Contributors

- B. Anusha Naidu
- Barigala Shainy
- Joyce Angel M
- Natasha Madurai

## License

The project is intended for academic and educational purposes. Licensing and reuse permissions for third-party datasets, SEM images, and other external resources remain subject to their respective terms.

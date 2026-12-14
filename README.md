<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# NFL Live Scores Dashboard with Sportmicro API

Open-source nfl live scores dashboard powered by the Sportmicro API. Explore American Football NFL data through a practical developer-focused example.

## Overview
This project implements a clean, production-style NFL live scores dashboard that demonstrates how developers can use Sportmicro sports data in real applications.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores

## Installation
1. Clone this repository:
   ```bash
   git clone https://github.com/yourusername/nfl-live-scores-dashboard-sportmicro-api.git
   cd nfl-live-scores-dashboard-sportmicro-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Replace `your_api_key_here` in `.env` with your actual Sportmicro API key.

## Setup Environment Variables
- `SPORTMICRO_API_KEY`: Your API key from Sportmicro.

## Build and Run
To build and start the application:
```bash
npm run build
npm start
```

To run in development mode:
```bash
npm run dev
```

## Project Structure
- **pages/**: Contains the Next.js pages.
- **components/**: Shared React components.
- **utils/**: Utility functions and API handlers.

## Contributing
Feel free to submit issues, forks, and pull requests. Contributions are welcome!

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Powered by Sportmicro
This project uses [Sportmicro](https://sportmicro.com) as the sports data provider for the NFL live scores dashboard.
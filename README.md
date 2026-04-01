# Mobile POS

Ant Design Mobile ဖြင့် ရေးသားထားသော Mobile-first POS (Point of Sale) Application

## Features

- 📱 Mobile-first responsive design
- 🛒 Shopping cart with quantity management
- 🔍 Product search
- 📂 Category filtering
- 💳 Multiple payment methods (Cash, KBZ Pay, Wave Money, Card)
- 🧾 Receipt generation
- 🇲🇲 Myanmar language support

## Tech Stack

- React 18
- Ant Design Mobile 5
- Vite

## Installation

```bash
cd projects/mobile-pos
npm install
```

## Development

```bash
npm run dev
```

App will run at http://localhost:3000

## Build

```bash
npm run build
```

## Project Structure

```
mobile-pos/
├── src/
│   ├── data/
│   │   └── products.js    # Dummy product data
│   ├── App.jsx            # Main POS component
│   ├── App.css            # Styles
│   ├── index.css          # Global styles
│   └── main.jsx           # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## Dummy Data

- 21 products across 4 categories
- Categories: အစားအသောက်, အဖျော်ယမကာ, မုန့်, လျှပ်စစ်ပစ္စည်း
- Payment methods: ငွေသား, KBZ Pay, Wave Money, ကတ်

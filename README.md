# Cron Parser - Node.js

A simple command line application that parses a cron expression
(with 5 time fields + command) and prints the expanded schedule.

This project **does not use any cron parser libraries**.

## Requirements

- Node.js (>= 14)
- macOS / Linux

## Usage

```bash
node cron-parser.js "*/15 0 1,15 * 1-5 /usr/bin/find"

#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import * as dotenv from 'dotenv';
import OpenAI from 'openai';
import fs from 'fs';

dotenv.config();

const program = new Command();
program
  .name('tax-tag')
  .description('Categorize receipts for content creation tax deductions.')
  .option('-f, --file <path>', 'path to receipt file')
  .option('-t, --text <text>', 'receipt text')
  .parse(process.argv);

const options = program.opts();

async function run() {
  if (!process.env.OPENAI_API_KEY) {
    console.error(chalk.red('Error: OPENAI_API_KEY environment variable is missing.'));
    process.exit(1);
  }

  let receiptText = '';
  if (options.file) {
    try {
      receiptText = fs.readFileSync(options.file, 'utf-8');
    } catch (e) {
      console.error(chalk.red(`Error reading file: ${e.message}`));
      process.exit(1);
    }
  } else if (options.text) {
    receiptText = options.text;
  } else {
    console.error(chalk.red('Please provide either --file or --text'));
    program.help();
  }

  const openai = new OpenAI();
  
  console.log(chalk.blue('Analyzing receipt with OpenAI...'));
  
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a tax assistant for content creators. Extract the line items from the receipt and categorize each for tax deductions (e.g. Equipment, Software, Travel, Meals, Office Supplies). Return a clean JSON object with a single key \"items\" containing an array of objects with keys: item, cost, category.' },
        { role: 'user', content: receiptText }
      ],
      response_format: { type: 'json_object' }
    });

    const data = JSON.parse(response.choices[0].message.content);
    console.log(chalk.green('\nCategorized Line Items:\n'));
    console.dir(data.items, { depth: null, colors: true });
  } catch (e) {
    console.error(chalk.red('Error analyzing receipt:'), e.message);
  }
}

run();

#!/usr/bin/env node
import React from 'react';
import { render } from 'ink';
import meow from 'meow';
import App from './app.js';

// Meow prints the help text for --help and the package.json version for
// --version, then exits before the interactive app starts.
meow(
	`
	Usage
	  $ aiformat

	Run it inside a project folder, pick files and folders with the arrow
	keys, and press Enter to copy them to the clipboard in an AI-friendly format.

	Options
	  --help     Show this help
	  --version  Show the installed version

	Keys
	  Up / Down     Move through the list
	  Left / Right  Select or deselect an item
	  Tab           Expand or collapse a folder
	  Enter         Copy the selected files
	  Type          Filter the list
`,
	{
		importMeta: import.meta,
	},
);

// Clear the console only once we know the interactive app is starting.
process.stdout.write('\x1Bc');

render(<App />);

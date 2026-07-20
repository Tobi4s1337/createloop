#!/usr/bin/env node
// `create-loop-env` is a thin launcher. All real logic lives in @createloop/cli.
// This is what `npm create loop-env` resolves to.
import { run } from '@createloop/cli';

run(process.argv, { name: 'create-loop-env' });

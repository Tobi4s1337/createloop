#!/usr/bin/env node
// `create-loop` is a thin launcher. All real logic lives in @createloop/cli.
// This is what `npm create loop` resolves to.
import { run } from '@createloop/cli';

run(process.argv);

import pc from 'picocolors';

interface Template {
  id: string;
  description: string;
}

const PLANNED_TEMPLATES: Template[] = [
  { id: 'react-native-expo', description: 'Cross-platform mobile app loop (Expo)' },
  { id: 'nextjs-landing', description: 'Marketing / landing page loop (Next.js)' },
  { id: 'nuxt4-app', description: 'Full-stack Vue application loop (Nuxt 4)' },
  { id: 'shopify-app', description: 'Embedded Shopify app loop' },
];

/** Print the (upcoming) template registry. */
export function list(): void {
  const idWidth = Math.max(...PLANNED_TEMPLATES.map((t) => t.id.length));

  console.log();
  console.log('  ' + pc.bold(pc.cyan('create-loop')) + pc.dim('  ·  template registry'));
  console.log();
  console.log('  ' + pc.yellow('⏳ Template registry launching soon.'));
  console.log('  ' + pc.dim('Planned stacks for the first release:'));
  console.log();
  for (const template of PLANNED_TEMPLATES) {
    console.log(
      `  ${pc.green('•')} ${pc.bold(template.id.padEnd(idWidth))}   ${pc.dim(template.description)}`,
    );
  }
  console.log();
  console.log(
    '  ' + pc.dim('Follow the launch & contribute templates at ') + pc.underline('https://createloop.dev'),
  );
  console.log();
}

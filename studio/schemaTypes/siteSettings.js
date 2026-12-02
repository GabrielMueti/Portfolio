import { defineType, defineField } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'main', title: 'Main', default: true },
    { name: 'home', title: 'Home extras' },
    { name: 'about', title: 'About' },
    { name: 'contact', title: 'Contact' },
    { name: 'text', title: 'Section text' },
    { name: 'seo', title: 'Browser & Google' },
  ],
  fields: [
    // ---------- MAIN ----------
    defineField({
      name: 'name',
      title: 'Name',
      description: 'Shown in the navbar, the top of the page and the footer.',
      type: 'string',
      group: 'main',
      validation: (rule) => rule.required(),
    }),
        defineField({
      name: 'logo',
      title: 'Logo picture',
      description:
        'A small, square picture shown top-left instead of your initials. Leave empty to show initials.',
      type: 'image',
      options: { hotspot: true },
      group: 'main',
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      description:
        'The short sentence under the name. Tip: put **double stars** around words to make them bold.',
      type: 'text',
      rows: 2,
      group: 'main',
      validation: (rule) => rule.required().max(200),
    }),
    defineField({
      name: 'cv',
      title: 'CV / Resume (PDF)',
      description: 'Upload a PDF. A download button appears on the home page.',
      type: 'file',
      options: { accept: '.pdf' },
      group: 'main',
    }),

    // ---------- HOME EXTRAS ----------
    defineField({
      name: 'availabilityText',
      title: 'Availability badge',
      description: 'Example: Available for opportunities. Leave empty to hide the badge.',
      type: 'string',
      group: 'home',
    }),
    defineField({
      name: 'roleLabel',
      title: 'Role label',
      description: 'Small text before the role. Default: Currently creating as',
      type: 'string',
      group: 'home',
    }),
    defineField({
      name: 'roleTitle',
      title: 'Role title',
      description: 'Example: Analytics Storyteller. Leave empty to hide.',
      type: 'string',
      group: 'home',
    }),
    defineField({
      name: 'stats',
      title: 'Highlight cards (max 2)',
      description: 'The two small floating cards, for example Models shipped = 12.',
      type: 'array',
      group: 'home',
      validation: (rule) => rule.max(2),
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'value', title: 'Value', type: 'string', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'value' } },
        },
      ],
    }),
    defineField({
      name: 'orbitText',
      title: 'Text around the circle',
      description: 'Default: My Projects • My Work',
      type: 'string',
      group: 'home',
    }),
    defineField({
      name: 'mascotEnabled',
      title: 'Show the cat mascot',
      type: 'boolean',
      initialValue: true,
      group: 'home',
    }),
    

    // ---------- ABOUT ----------
    defineField({
      name: 'profileImage',
      title: 'Profile photo (optional)',
      type: 'image',
      options: { hotspot: true },
      group: 'about',
    }),
    defineField({
      name: 'aboutText',
      title: 'About me',
      description: 'A short bio. Press Enter twice for a new paragraph.',
      type: 'text',
      rows: 6,
      group: 'about',
    }),
    defineField({
      name: 'skills',
      title: 'Skills / services',
      description: 'Type one, press Enter, then the next. Do not paste a whole list.',
      type: 'array',
      of: [{ type: 'string' }],
      options: { layout: 'tags' },
      group: 'about',
    }),

    // ---------- CONTACT ----------
    defineField({ name: 'email', title: 'Contact email', type: 'string', group: 'contact', validation: (r) => r.email() }),
    defineField({ name: 'phone', title: 'Phone number', description: 'Optional.', type: 'string', group: 'contact' }),
    defineField({ name: 'location', title: 'Location', description: 'Optional.', type: 'string', group: 'contact' }),
    defineField({
      name: 'socials',
      title: 'Social links',
      type: 'array',
      group: 'contact',
      of: [
        {
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label (e.g. LinkedIn)', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'url', title: 'Link', type: 'url', validation: (r) => r.required() }),
          ],
          preview: { select: { title: 'label', subtitle: 'url' } },
        },
      ],
    }),

    // ---------- SECTION TEXT ----------
    // Headings support two tricks:  [[gradient words]]  and  **bold words**
    defineField({ name: 'heroGreeting', title: 'Greeting above the name', description: "Default: Hello, I'm", type: 'string', group: 'text' }),
    defineField({ name: 'heroButtonText', title: 'Main button text', description: 'Default: View My Work', type: 'string', group: 'text' }),
    defineField({ name: 'cvButtonText', title: 'CV button text', description: 'Default: Download CV', type: 'string', group: 'text' }),
    defineField({ name: 'aboutEyebrow', title: 'About small label', description: 'Default: 01 / About', type: 'string', group: 'text' }),
    defineField({
      name: 'aboutHeading',
      title: 'About heading',
      description: 'Put [[double brackets]] around words to give them the blue gradient. Press Enter for a new line.',
      type: 'text',
      rows: 2,
      group: 'text',
    }),
    defineField({ name: 'skillsHeading', title: 'Skills heading (optional)', type: 'string', group: 'text' }),
    defineField({ name: 'projectsEyebrow', title: 'Projects small label', description: 'Default: 02 / Selected work', type: 'string', group: 'text' }),
    defineField({ name: 'projectsHeading', title: 'Projects heading', description: 'Use [[double brackets]] for the gradient.', type: 'text', rows: 2, group: 'text' }),
    defineField({ name: 'projectsSubtitle', title: 'Projects subtitle', type: 'text', rows: 2, group: 'text' }),
    defineField({ name: 'contactEyebrow', title: 'Contact small label', description: "Default: 03 / Let's connect", type: 'string', group: 'text' }),
    defineField({ name: 'contactHeading', title: 'Contact heading', description: 'Use [[double brackets]] for the gradient.', type: 'text', rows: 2, group: 'text' }),
    defineField({ name: 'contactSubtitle', title: 'Contact subtitle', type: 'text', rows: 2, group: 'text' }),
    defineField({ name: 'contactButtonText', title: 'Contact button text', description: 'Default: Say hello', type: 'string', group: 'text' }),
    defineField({ name: 'footerText', title: 'Footer text', description: 'Default: Designed with curiosity. Built with intention.', type: 'string', group: 'text' }),

    // ---------- SEO ----------
    defineField({
      name: 'seoTitle',
      title: 'Browser tab title',
      description: 'Also the title shown in Google. Example: Jane Doe | Data Analyst',
      type: 'string',
      group: 'seo',
      validation: (rule) => rule.max(60),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description for Google',
      description: 'One or two sentences (max 160 characters).',
      type: 'text',
      rows: 3,
      group: 'seo',
      validation: (rule) => rule.max(160),
    }),
  ],
})
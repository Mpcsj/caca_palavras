---
name: Cardio-Quest Design System
colors:
  surface: '#fff8f7'
  surface-dim: '#f1d3d0'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ef'
  surface-container: '#ffe9e7'
  surface-container-high: '#ffe2de'
  surface-container-highest: '#f9dcd9'
  on-surface: '#271816'
  on-surface-variant: '#5b403d'
  inverse-surface: '#3e2c2a'
  inverse-on-surface: '#ffedeb'
  outline: '#8f6f6c'
  outline-variant: '#e4beba'
  surface-tint: '#ba1a20'
  primary: '#af101a'
  on-primary: '#ffffff'
  primary-container: '#d32f2f'
  on-primary-container: '#fff2f0'
  inverse-primary: '#ffb3ac'
  secondary: '#526069'
  on-secondary: '#ffffff'
  secondary-container: '#d3e2ed'
  on-secondary-container: '#56656e'
  tertiary: '#005f7b'
  on-tertiary: '#ffffff'
  tertiary-container: '#00799c'
  on-tertiary-container: '#e9f7ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb3ac'
  on-primary-fixed: '#410003'
  on-primary-fixed-variant: '#930010'
  secondary-fixed: '#d6e5ef'
  secondary-fixed-dim: '#bac9d3'
  on-secondary-fixed: '#0f1d25'
  on-secondary-fixed-variant: '#3b4951'
  tertiary-fixed: '#bee9ff'
  tertiary-fixed-dim: '#7bd1f8'
  on-tertiary-fixed: '#001f2a'
  on-tertiary-fixed-variant: '#004d65'
  background: '#fff8f7'
  on-background: '#271816'
  surface-variant: '#f9dcd9'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  title-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-base:
    fontFamily: Lexend
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-sm:
    fontFamily: Lexend
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  grid-letter:
    fontFamily: Lexend
    fontSize: 22px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  grid-gap: 2px
---

## Brand & Style
This design system is built on a "Tactile Educational" philosophy. It balances the precision of medical science with the high-engagement energy of gamified learning. The brand personality is encouraging, clear, and approachable, aimed at students and medical enthusiasts who find joy in discovery. 

The visual style utilizes a modern take on tactile interfaces, featuring soft card surfaces and clear, high-contrast borders. It avoids the cold, sterile feeling of traditional medical software by introducing playful, hand-drawn medical illustrations and organic shapes. The interface should feel like a premium educational board game—structured but deeply inviting.

## Colors
The palette is dominated by the energetic **Heart Red**, used primarily for key actions, brand elements, and success states within game mechanics. The **Clinical Blue** acts as the primary surface color for containers and backgrounds, providing a cooling effect that maintains focus. 

The **Dark Navy** is reserved strictly for high-readability text and structural borders, ensuring the educational content remains accessible. **Soft Pinks** are used for secondary highlight states, such as "found" words in a grid or background decorative washes. This color strategy ensures that "Blood" and "Oxygen" themes are visually reinforced throughout the journey.

## Typography
The typographic hierarchy uses **Plus Jakarta Sans** for headlines to provide a friendly, optimistic, and rounded aesthetic that feels modern and approachable. 

**Lexend** is utilized for body text and game elements due to its roots in educational accessibility and readability. Specifically for the word search grid, Lexend’s geometric clarity ensures letters are easily distinguishable even when overlapping with selection lines. All game-related labels should be set in semi-bold to maintain a "game-board" authoritative feel.

## Layout & Spacing
The layout follows a **Fixed Grid** model for game areas to ensure the word search remains consistent across devices, while using a **Fluid Grid** for educational content sections. 

Information is organized into "Medical Modules" (cards). A 24px (md) margin is the standard for container padding, while the word search grid utilizes a tight 2px gap between letter cells to create a unified block of text. Content sections should utilize generous vertical whitespace (lg/xl) to separate the game area from the instructional text, mimicking the layout of a well-designed textbook page.

## Elevation & Depth
Depth is created through **Tonal Layers** rather than heavy shadows. The primary background is the neutral off-white, while the interactive cards use a pure white surface with a thin (1px) Dark Navy or Primary Red border. 

To indicate interactivity without breaking the playful aesthetic, use a "Lifted" effect: a subtle, low-blur shadow (4px blur, 10% opacity) that makes cards look like physical pieces of a game board. When a word is found or a button is pressed, the element should visually "sink" by removing the shadow and shifting the element down by 1-2 pixels.

## Shapes
The shape language is consistently **Rounded**. All cards, buttons, and input fields use a 0.5rem base radius. Decorative elements, such as the Word Search container, should use a larger 1.5rem (rounded-xl) radius to emphasize the friendly, non-intimidating nature of the educational tool. 

Illustrations of organs and blood cells should avoid sharp points, favoring organic, "bubbly" curves that align with the rounded typography.

## Components
- **Game Cards:** White backgrounds with a 1px Dark Navy border. Headers should have a subtle Clinical Blue background fill to separate the title from the content.
- **Action Buttons:** Large, pill-shaped, and filled with Heart Red. Use white text in semi-bold Lexend.
- **Word Search Grid:** Each letter resides in a square cell with no border. Upon selection, a Soft Pink pill-shaped "highlighter" overlay appears behind the string of letters.
- **List Markers:** Standard bullet points are replaced by small Heart Icons in Heart Red.
- **Illustrations:** Placed as floating decorative elements in the corners of cards, often slightly overlapping the borders to break the rigid grid and add a sense of play.
- **Status Badges:** Pill-shaped chips using Soft Pink for "In Progress" and Clinical Blue for "Completed."
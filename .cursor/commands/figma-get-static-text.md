# Get Figma Static Text Component

Get static text from button components in Figma and convert them to multilanguage format for the project's dictionary system.

## Usage

```bash
@figma-get-text --url https://figma.com/design/fileKey/fileName?node-id=1-2 [--category general] [--output src/dictionaries] [--languages id,en]
```

## Parameters

- `--url`: Complete Figma URL with node-id parameter (required)
- `--category`: Dictionary category to add text to (default: `general`)
- `--output`: Output directory path (default: `src/dictionaries`)
- `--languages`: Comma-separated language codes (default: `id,en`)
- `--merge`: Merge with existing dictionary files (default: `true`)

## Process

### 1. Extract and Validate Node ID

- Convert URL format to MCP compatible node ID (e.g., `1-2` → `"1:2"`)
- Validate Figma URL format and extract file key

### 2. Fetch Component Text

- Use MCP Figma to search for components with name containing "Button" or "Master Button"
- Extract all text content from button components
- Filter out non-text elements (icons, decorative elements)

### 3. Text Processing and Key Generation

- Clean text (remove extra whitespace, normalize case)
- Generate camelCase keys from text content:
  - "View All" → `viewAll`
  - "Read More" → `readMore`
  - "Get Directions" → `getDirections`
- Detect duplicate keys and append numbers if needed

### 4. Language Conversion

- **ID (Indonesian)**: Use original text if already in Indonesian, otherwise prompt for translation
- **EN (English)**: Use original text if in English, otherwise prompt for translation
- Maintain consistent terminology with existing dictionary entries

### 5. Dictionary Integration

- Load existing dictionary files (`id.json`, `en.json`)
- Add new entries to specified category
- Preserve existing structure and formatting
- Sort keys alphabetically within categories
- Backup original files before modification

### 6. Translation Review & Quality Check

- **Review Indonesian translations** for context appropriateness
- **Check for brand-specific terminology** (e.g., "Bakery" → "Roti & Kue")
- **Validate navigation terms** (e.g., "Contact Us" → "Kontak" for brevity)
- **Ensure consistency** with existing project terminology
- **Final approval** before completing the process

## Expected Output

### Console Output:

✅ Extracted 5 text elements from Figma component
📝 Generated keys: viewDetails, readMore, getDirections, watchVideo, discoverMore
🔄 Processing translations...
🔍 **Translation Review Phase:**
   - "Brands" → "Merek" ✅ (improved from "Brands")
   - "Bakery" → "Roti & Kue" ✅ (improved from "Bakery")
   - "Contact Us" → "Kontak" ✅ (improved from "Hubungi Kami")
   - "What's On" → "Acara Terkini" ✅ (improved from "Apa yang Terjadi")
💾 Updated dictionaries:
src/dictionaries/id.json (5 new entries in 'general')
src/dictionaries/en.json (5 new entries in 'general')

### Updated Dictionary Files:

**id.json** (existing + new entries):
```json
{
  "general": {
    "viewAll": "Lihat Semua",
    "viewAllAreas": "Lihat Semua Area",
    // ... existing entries ...
    "getDirections": "Dapatkan Petunjuk",
    "watchVideo": "Tonton Video"
  },
  "experience": {
    // ... existing categories preserved ...
  }
}
```

## Error Handling

- **Invalid Figma URL**: Show format example and exit
- **Missing component**: List available components in the file
- **Network issues**: Retry mechanism with timeout
- **File permission errors**: Check write permissions and suggest solutions
- **Duplicate keys**: Show conflict and provide resolution options
- **Translation failures**: Allow manual input for failed translations

## Integration Notes

- Follows project's existing dictionary structure with categories
- Maintains camelCase naming convention for keys
- Preserves existing translations and adds only new entries
- Compatible with the project's i18n system using `useDictionaries` hook
- Supports the multiple languages currently used in the project (ID, EN)

## Example Workflow

1. Designer updates button text in Figma
2. Developer runs command with specific category
3. Tool extracts text and generates appropriate keys
4. **Translation review phase** - improve Indonesian translations for context
5. Existing dictionary structure is preserved
6. New translations are added to appropriate category
7. **Final quality check** - verify translations match brand voice
8. Code can immediately use new dictionary keys via `useDictionaries` hook
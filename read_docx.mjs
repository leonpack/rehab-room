import { readFileSync } from 'fs';
import { unzipSync } from 'zlib';

// Read docx as zip
const buf = readFileSync('requirement.docx');

// Find PK signatures and parse manually using built-in
// Use a simpler approach - extract with decompress
import { execSync } from 'child_process';

// Try using expand/tar on windows
try {
  execSync('tar -xf requirement.docx word/document.xml -C tmp_docx', {stdio:'pipe'});
} catch(e) {
  // try another way
  execSync('mkdir tmp_docx 2>nul & tar -xf requirement.docx -C tmp_docx word/document.xml', {stdio:'pipe', shell:true});
}

import { readFileSync as rf } from 'fs';
const xml = rf('tmp_docx/word/document.xml', 'utf8');

// Extract text from XML
const textMatches = xml.match(/<w:t[^>]*>([^<]*)<\/w:t>/g) || [];
const texts = textMatches.map(m => m.replace(/<[^>]+>/g, ''));

// Group by paragraphs
const paras = xml.split('</w:p>');
const result = paras.map(para => {
  const ts = para.match(/<w:t[^>]*>([^<]*)<\/w:t>/g) || [];
  return ts.map(t => t.replace(/<[^>]+>/g, '')).join('');
}).filter(t => t.trim());

console.log(result.join('\n'));

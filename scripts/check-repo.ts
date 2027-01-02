// What only this extension needs. `turbowarp-extension-tools repo check` runs first and checks
// what the whole family shares.
import {execFile} from 'node:child_process';
import {readFile} from 'node:fs/promises';
import {promisify} from 'node:util';
import {serializeExtensionManifest} from '@kubohiroya/turbowarp-extension-manifest';

interface PackageMetadata {
  name: string;
  version: string;
  homepage?: string;
}

interface RepoPolicy {
  packageType: string;
  homepage: string;
  extension: {
    id: string;
    standaloneBundle: string;
    manifest: string;
    compositionTypes: string;
  };
}

interface PackResult {
  files: {path: string}[];
}

const execFileAsync = promisify(execFile);
const errors: string[] = [];

const packageMetadata = JSON.parse(await readFile('package.json', 'utf8')) as PackageMetadata;
const policy = JSON.parse(await readFile('repo-policy.json', 'utf8')) as RepoPolicy;
const readme = await readFile('README.md', 'utf8');
const changelog = await readFile('CHANGELOG.md', 'utf8');
const bundle = await readFile(policy.extension.standaloneBundle, 'utf8');
const blockDefinitions = JSON.parse(await readFile('src/block-definitions.json', 'utf8')) as unknown;
const extensionManifest = await readFile(policy.extension.manifest, 'utf8');
const compositionTypes = await readFile(policy.extension.compositionTypes, 'utf8');
const pages = [
  await readFile('docs/index.html', 'utf8'),
  await readFile('docs/ja/index.html', 'utf8')
];

checkPolicy();
checkPackageMetadata();
checkReadme();
checkChangelog();
checkBundleMetadata();
checkExtensionManifest();
await checkPackContents();

if (errors.length > 0) {
  throw new Error(`Repository policy check failed:\n- ${errors.join('\n- ')}`);
}

process.stdout.write('Repository policy is aligned.\n');

function checkPolicy() {
  if (policy.packageType !== 'extension-composition') {
    errors.push('repo-policy.json packageType must be extension-composition');
  }
  if (policy.homepage !== 'pages') errors.push('repo-policy.json homepage must record Pages as the user entrypoint');
}

function checkPackageMetadata() {
  if (packageMetadata.homepage !== 'https://kubohiroya.github.io/turbowarp-diagnostic-overlay/') {
    errors.push('package.json homepage must point to the Pages user guide');
  }
}

function checkReadme() {
  const installLine = `pnpm add --save-exact ${packageMetadata.name}@${packageMetadata.version}`;
  const cdnUrl = `https://cdn.jsdelivr.net/npm/${packageMetadata.name}@${packageMetadata.version}/dist/diagnostic-overlay.js`;
  if (!readme.includes(installLine)) errors.push('README.md install example must match package version');
  if (!readme.includes(cdnUrl)) errors.push('README.md CDN URL must match package version');
  if (!readme.includes('SPDX-License-Identifier: MPL-2.0')) {
    errors.push('README.md License section must include the SPDX identifier');
  }
  for (const page of pages) {
    if (!page.includes(installLine) || !page.includes(cdnUrl)) {
      errors.push('Pages guides must match package version install and CDN examples');
    }
  }
}

function checkChangelog() {
  if (!changelog.includes(`## [${packageMetadata.version}]`)) {
    errors.push('CHANGELOG.md must contain the current package version section');
  }
}

function checkBundleMetadata() {
  if (!bundle.includes('// License: MPL-2.0')) {
    errors.push('dist/diagnostic-overlay.js license metadata must be MPL-2.0');
  }
  if (!bundle.includes('// ID: kubohiroyadiagnosticoverlay')) {
    errors.push('dist/diagnostic-overlay.js must retain Diagnostic Overlay extension ID');
  }
  if (!compositionTypes.includes('createDiagnosticOverlayComposition')) {
    errors.push('dist/lib/composition.d.ts must retain Composition API types');
  }
}

function checkExtensionManifest() {
  const expected = serializeExtensionManifest(policy.extension.id, blockDefinitions);
  if (extensionManifest !== expected) {
    errors.push('dist/extension-manifest.json must match src/block-definitions.json byte-for-byte');
  }
  const manifestUrl = `https://cdn.jsdelivr.net/npm/${packageMetadata.name}@${packageMetadata.version}/${policy.extension.manifest}`;
  if (!readme.includes(manifestUrl)) {
    errors.push('README.md manifest URL must match package version and repository policy');
  }
}

async function checkPackContents() {
  const {stdout} = await execFileAsync('npm', ['pack', '--dry-run', '--ignore-scripts', '--json']);
  const [pack] = JSON.parse(stdout) as PackResult[];
  if (!pack) {
    errors.push('npm pack must report a package');
    return;
  }
  const files = new Set(pack.files.map((file) => file.path));
  for (const file of [policy.extension.manifest, policy.extension.compositionTypes]) {
    if (!files.has(file)) errors.push(`npm pack must include ${file}`);
  }
}

import fs from 'fs';
import path from 'path';
import { content } from '@/resources/content';

describe('CV Assets and Localization', () => {
  it('has valid cvUrl paths configured for English and French', () => {
    expect(content.en.systemConfig.cvUrl).toBe('/Salah_KHADIR_CV_en.pdf');
    expect(content.fr.systemConfig.cvUrl).toBe('/Salah_KHADIR_CV_fr.pdf');
  });

  it('ensures referenced CV PDF files exist in the public directory', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const enCvPath = path.join(publicDir, content.en.systemConfig.cvUrl.replace(/^\//, ''));
    const frCvPath = path.join(publicDir, content.fr.systemConfig.cvUrl.replace(/^\//, ''));

    expect(fs.existsSync(enCvPath)).toBe(true);
    expect(fs.existsSync(frCvPath)).toBe(true);
  });
});

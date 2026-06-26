'use server';

import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

export async function uploadFile(formData: FormData) {
  const file = formData.get('file') as File;
  if (!file) return { success: false, message: 'No file provided' };

  // Strict Mime-Type check
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  if (!allowedTypes.includes(file.type)) {
    return { success: false, message: 'Invalid file type. Only images are allowed.' };
  }

  // Size limit (5MB)
  if (file.size > 5 * 1024 * 1024) {
    return { success: false, message: 'File size too large (Max 5MB).' };
  }

  try {
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadDir = join(process.cwd(), 'public', 'uploads');
    
    // Defensive directory check
    if (!existsSync(uploadDir)) {
      await mkdir(uploadDir, { recursive: true });
    }

    const name = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '')}`;
    const path = join(uploadDir, name);
    
    await writeFile(path, buffer);
    return { success: true, url: `/uploads/${name}` };
  } catch (error) {
    console.error('Upload Error:', error);
    return { success: false, message: 'Internal upload failure' };
  }
}

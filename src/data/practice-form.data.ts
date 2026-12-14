import { resolve } from 'node:path';
import { z } from 'zod';
import type { PracticeFormData } from '../types/practice-form.types.js';
import {
  getParallelDataIndex,
  type ParallelDataContext
} from '../utils/data/parallel-data.util.js';
import practiceFormJson from './practice-form/data.json' with { type: 'json' };

const practiceFormRecordSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  gender: z.enum(['Male', 'Female', 'Other']),
  mobile: z.string().min(1),
  dateOfBirth: z.string().min(1),
  subjects: z.array(z.string()).readonly(),
  hobbies: z.array(z.enum(['Sports', 'Reading', 'Music'])).readonly(),
  picturePath: z.string().min(1),
  currentAddress: z.string().min(1),
  state: z.enum(['NCR', 'Uttar Pradesh', 'Haryana', 'Rajasthan']),
  city: z.string().min(1)
});

const practiceFormSchema = z.object({
  valid: z.array(practiceFormRecordSchema).min(1)
});

const practiceFormData = practiceFormSchema.parse(practiceFormJson);

// Always return copies of JSON arrays and objects so parallel tests cannot mutate shared data.
function createFromRecord(
  record: PracticeFormData,
  overrides: Partial<PracticeFormData> = {}
): PracticeFormData {
  return {
    ...record,
    subjects: [...record.subjects],
    hobbies: [...record.hobbies],
    picturePath: resolve(process.cwd(), record.picturePath),
    ...overrides
  };
}

export function getValidPracticeFormDataCount(): number {
  return practiceFormData.valid.length;
}

export function createValidPracticeFormData(
  indexOrContext?: number | ParallelDataContext
): PracticeFormData {
  const index = typeof indexOrContext === 'number'
    ? indexOrContext
    : getParallelDataIndex(practiceFormData.valid.length, indexOrContext);

  if (!Number.isInteger(index) || index < 0 || index >= practiceFormData.valid.length) {
    throw new Error(
      `Practice Form data index ${index} is outside the valid pool (0-${practiceFormData.valid.length - 1}).`
    );
  }

  return createFromRecord(practiceFormData.valid[index] as PracticeFormData);
}

export function createPracticeFormDataWithoutMobile(
  indexOrContext?: number | ParallelDataContext
): PracticeFormData {
  const data = createValidPracticeFormData(indexOrContext);
  return createFromRecord(data, { mobile: '' });
}

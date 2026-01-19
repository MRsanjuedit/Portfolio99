"use server";

import { getLoveCount, incrementLoveCount } from '@/lib/database';

export type LoveCountActionResult =
  | { success: true; count: number }
  | { success: false; message: string };

export async function getLoveCountServerAction(): Promise<LoveCountActionResult> {
  try {
    const count = await getLoveCount();
    return {
      success: true as const,
      count,
    };
  } catch (error) {
    return {
      success: false as const,
      message: "Failed to get love count",
    };
  }
}

export async function setLoveCountServerAction(): Promise<LoveCountActionResult> {
  try {
    const count = await incrementLoveCount();

    return {
      success: true as const,
      count,
    };
  } catch (error) {
    return {
      success: false as const,
      message: "Failed to update love count",
    };
  }
}

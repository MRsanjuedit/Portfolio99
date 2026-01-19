'use server';

import { getViews, incrementViews } from '@/lib/database';

export async function getViewsServerAction() {
  try {
    const views = await getViews();

    return {
      success: true,
      message: views,
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to get views',
    };
  }
}

export async function setViewsServerAction() {
  try {
    await incrementViews();

    return {
      success: true,
      message: 'Views set successfully',
    };
  } catch (error) {
    return {
      success: false,
      message: 'Failed to set views',
    };
  }
}

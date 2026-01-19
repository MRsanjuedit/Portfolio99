import { getViews, incrementViews } from '@/lib/database';

const View = {
  async findOne() {
    const views = await getViews();
    return { views };
  },
  async findOneAndUpdate(_filter: any, _update: any, _opts?: any) {
    await incrementViews();
    const views = await getViews();
    return { views };
  },
};

export default View;

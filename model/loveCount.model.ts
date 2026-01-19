import { getLoveCount, incrementLoveCount } from '@/lib/database';

const LoveCount = {
  async findOne() {
    const count = await getLoveCount();
    return { count };
  },
  async findOneAndUpdate(_filter: any, _update: any, _opts?: any) {
    const count = await incrementLoveCount();
    return { count };
  },
};

export default LoveCount;

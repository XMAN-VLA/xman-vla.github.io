# XMan-VLA

**Training and Execution Recipes for Everyday Humanoid Manipulation**

AgiBot X-Lab · [arXiv:2612.44350](https://arxiv.org/abs/2612.44350) · 2026

[Project page](https://xman-vla.github.io/) · [Paper (PDF)](https://arxiv.org/pdf/2612.44350) · [Retail demo](https://xman-vla.github.io/#demo) · [Ablation data (CSV)](materials/staged_ablation.csv)

XMan-VLA adapts pretrained vision-language-action policies to the AgiBot X2 humanoid. The system aligns motion across robots, guides the policy toward the requested product, and uses deployment feedback to improve grasping and recovery.

[![The three stages of XMan-VLA, from motion alignment through effective supervision to deployment and feedback](materials/images/diagram-0.webp)](https://xman-vla.github.io/#method)

During deployment at retail kiosks in more than four Chinese cities, X2 fulfilled 98% of over 10,000 customer orders without operator intervention. The [simulator results](https://xman-vla.github.io/#simulator) report controlled retrieval trials separately.

## Authors

Guodong Zhang, Fangyu Sun, Ao Shen, Tengyu Hou, Zhongyuan Liu, Zhengyuan Xie, Yilong Chen, Haonan Li, Yeyan Zhang, Siyuan He, Shoujing Zhu, Zhihui Peng, and Chengcheng Xu

## Citation

```bibtex
@misc{zhang2026xmanvla,
  title = {{XMan-VLA}: Training and Execution Recipes for Everyday Humanoid Manipulation},
  author = {Guodong Zhang and Fangyu Sun and Ao Shen and Tengyu Hou and Zhongyuan Liu and Zhengyuan Xie and Yilong Chen and Haonan Li and Yeyan Zhang and Siyuan He and Shoujing Zhu and Zhihui Peng and Chengcheng Xu},
  year = {2026},
  eprint = {2612.44350},
  archivePrefix = {arXiv},
  primaryClass = {cs.RO},
  doi = {10.48550/arXiv.2612.44350},
  url = {https://arxiv.org/abs/2612.44350}
}
```

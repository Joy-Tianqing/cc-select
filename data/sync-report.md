# Criterion Closet Picks 自动巡检同步报告 (2026-12-11)

本次从 Criterion 官方 YouTube Atom Feed 发现 **2** 份尚未入库的新 Closet Picks：

## Ron Howard's Closet Picks (2026-12-11)

- **YouTube**: https://www.youtube.com/watch?v=ch_bW1_QwAU
- **Criterion 官方页**: _待补全_
- **影片主库命中率**: **8/8**
- **草稿文件**: `data/drafts/closet-draft-ron-howard-2026.json`

### 补全与上线 Checklist
- [ ] 核对中文名 `celebrityNameZh` 与身份标签 `role` / `roleZh`
- [ ] 补齐官方 `images.criterion.com` 肖像 URL（`portraitUrl` 与 `portraitFallbackS3Url`）
- [ ] 补齐官网 `criterionId` 与 `officialListUrl`

已自动复用主库影片（8 部）：`film-27871` (12 ANGRY MEN)、`film-34869` (NETWORK)、`film-30203` (HUD)、`film-860` (THE SPY WHO CAME IN FROM THE COLD)、`film-29466` (NIGHT MOVES)、`film-29459` (IN THE HEAT OF THE NIGHT)、`film-29154` (MOONSTRUCK)、`film-3560` (THE GOLDEN AGE OF TELEVISION)

## Anthony Vaccarello’s Closet Picks (2026-12-09)

- **YouTube**: https://www.youtube.com/watch?v=B4UhYTgRUOU
- **Criterion 官方页**: _待补全_
- **影片主库命中率**: **6/6**
- **草稿文件**: `data/drafts/closet-draft-anthony-vaccarello-2026.json`

### 补全与上线 Checklist
- [ ] 核对中文名 `celebrityNameZh` 与身份标签 `role` / `roleZh`
- [ ] 补齐官方 `images.criterion.com` 肖像 URL（`portraitUrl` 与 `portraitFallbackS3Url`）
- [ ] 补齐官网 `criterionId` 与 `officialListUrl`

已自动复用主库影片（6 部）：`film-29014` (CRASH)、`film-27953` (THE BITTER TEARS OF PETRA VON KANT)、`film-28739` (THE PIANO TEACHER)、`film-718` (MAN BITES DOG)、`film-28593` (TIE ME UP! TIE ME DOWN!)、`boxset-3626` (PASOLINI 101)

---
### 完成补全后的标准合并步骤
1. 补全草稿 JSON 中缺失的 `portraitUrl` / `celebrityNameZh` / `role` /（如有）`newFilms`。
2. 运行 `npm run catalog:apply data/drafts/<id>.json` 自动合入全量库并同步更新 `featured.ts` 与 `meta.ts`（同时删除草稿）。
3. 运行 `npm run typecheck && npm test && npm run verify:assets:changed`。
4. 标记 PR 为 Ready for Review 并合并，`.github/workflows/deploy.yml` 将自动构建发布到 GitHub Pages。

# 商品展示与报价页面

纯静态商品展示页，免费托管在 GitHub Pages，安卓平板、手机、电脑浏览器均可查看。

## 文件说明

- `index.html`：展示页面，一般不用改
- `products.js`：商品名称、简介、报价都在这里改
- `images/`：放 10 张商品图片

## 图片命名

把 10 张商品图片分别改名为：

```
p01.jpg  p02.jpg  p03.jpg  p04.jpg  p05.jpg
p06.jpg  p07.jpg  p08.jpg  p09.jpg  p10.jpg
```

放进 `images` 文件夹即可，顺序与 `products.js` 里的 10 个商品一一对应。
如果图片是 png 格式，打开 `products.js`，把对应那行的 `.jpg` 改成 `.png`。

## 修改价格或简介

只编辑 `products.js`，保存后重新上传覆盖 GitHub 上的同名文件；
同时把 `index.html` 第 6 行 `products.js?v=1` 的数字加 1（例如改成 `v=2`），客户刷新即可看到最新内容。

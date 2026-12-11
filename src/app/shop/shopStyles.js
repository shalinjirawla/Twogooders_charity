const classNames = `
  addButton bagHeading bagImageFrame bagItem bagItemInfo bagItems bagLayout bagLoading bagQuantity bagWrap breadcrumb buyActions
  captionIcon catalog catalogHeader catalogIntro closingBand closingFlower demoItemNote demoNote demoNoteMark detailCopy detailDescription
  detailGrid detailImage detailImageBadge detailImageFrame detailPrice detailsLink detailTitle detailWrap emptyBag emptyBagIcon eyebrow
  eyebrowDot eyebrowLight hero heroActions heroCaption heroCopy heroImage heroLead heroNote heroOrb heroStamp heroTitle heroVisual
  imageArrow impactCard impactIcon includedBlock includedList lightButton linePrice orderSummary page photoFrame primaryButton productBadge
  productCard productCategory productCopy productGrid productImage productImageFrame productImageLink productMeta productName productPrice
  promiseDivider promiseStrip quantityPicker related relatedCard relatedGrid relatedHeader relatedImageFrame removeButton sectionTitle stampStar
  summaryNote trustRow
`.trim().split(/\s+/);

export const styles = Object.fromEntries(
  classNames.map((name) => [name, `tg-shop-${name}`]),
);

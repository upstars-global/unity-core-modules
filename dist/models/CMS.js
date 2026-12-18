class CurrentPage {
  content;
  id;
  slug;
  title;
  contentMain;
  json;
  meta;
  constructor(data) {
    this.id = data.id;
    this.content = data.content;
    this.slug = data.path;
    this.title = data.title;
    this.contentMain = data.blocks?.["content-main"] || "";
    this.json = JSON.parse(data.blocks?.json || "{}");
    this.meta = {
      metaDescription: data.blocks?.description || "",
      metaKeywords: data.blocks?.keywords || "",
      metaTitle: data.blocks?.title || "",
      json: JSON.parse(data.blocks?.json || "{}"),
      mainContent: data.blocks?.["content-main"] || ""
    };
  }
}
export {
  CurrentPage
};
//# sourceMappingURL=CMS.js.map

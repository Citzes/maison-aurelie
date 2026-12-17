const unsplash = (photoId, width = 1400) =>
  `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=80`;

export const siteImages = {
  hero:              unsplash("1594552072238-b8a33785b261", 2200),
  collectionBridal:  unsplash("1515934751635-c81c6bc9a2d8"),
  collectionQuince:  unsplash("1566174053879-31528523f8ae"),
  collectionCouture: unsplash("1539008835657-9e8e9680c956"),
  bespokeDesigner:   unsplash("1558769132-cb1aea458c5e"),
  bespokeDetail:     unsplash("1620799140408-edc6dcb6d633", 800),
  aboutAtelier:      unsplash("1490481651871-ab68de25d43d"),
  aboutFabric:       unsplash("1528459801416-a9e53bbf4e17", 800),
};

export const resizeImage = (url, width) => url.replace(/([?&])w=\d+/, `$1w=${width}`);

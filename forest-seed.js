// Sample forests and plants, generated once from Wikipedia and GBIF (iNaturalist observations near each forest).
// Trees are excluded; plants are frequently observed within about 15 km of the forest's center.
const SEED_FORESTS = [
    {
        "name":  "Okanogan–Wenatchee National Forest",
        "location":  "Washington, USA",
        "description":  "The Okanogan–Wenatchee National Forest is a U.S. National Forest located in Okanogan County in north-central Washington, United States.",
        "plants":  [
                       {
                           "name":  "Lyall\u0027s mariposa lily",
                           "scientificName":  "Calochortus lyallii",
                           "family":  "Liliaceae",
                           "description":  "Calochortus lyallii, or Lyall\u0027s mariposa lily, is a North American species of flowering plant in the lily family. It is native and endemic to Province of British Columbia in western Canada, as well as the State of Washington in the northwestern United States. It only grows east of the Cascade crest in the mountains and foothills, and though its numbers are apparently secure in Washington, it is considered to be a blue-listed species in Canada- blue-listed taxa are at risk, but are not extirpated, endangered or threatened. It is found in dry to mesic open forest at lower to middle elevations in the mountains, commonly found with Pinus ponderosa, Pseudotsuga menziesii, Calamagrostis rubescens (pinegrass) and Carex geyeri.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Calochortus_lyallii_2.jpg/330px-Calochortus_lyallii_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Oregon bitter-root",
                           "scientificName":  "Lewisia rediviva",
                           "family":  "Montiaceae",
                           "description":  "Bitterroot is a small perennial herb in the family Montiaceae. Its specific epithet rediviva refers to its ability to regenerate from dry and seemingly dead roots.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Lewisia_rediviva_9789.JPG/330px-Lewisia_rediviva_9789.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Silver-crown",
                           "scientificName":  "Cacaliopsis nardosmia",
                           "family":  "Asteraceae",
                           "description":  "Cacaliopsis is a monotypic genus of flowering plants in the aster family, Asteraceae, containing the single species Cacaliopsis nardosmia. It is known by the common name silvercrown. It is native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Cacaliopsis_nardosmia_2.jpg/330px-Cacaliopsis_nardosmia_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Wyethia sagittata",
                           "scientificName":  "Wyethia sagittata",
                           "family":  "Asteraceae",
                           "description":  "Balsamorhiza sagittata is a North American species of flowering plant in the tribe Heliantheae of the family Asteraceae known by the common name arrowleaf balsamroot. Also sometimes called Oregon sunflower or Okanagan Sunflower, it is widespread across western Canada and much of the western United States.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Balsamorhiza_sagittata_10.jpg/330px-Balsamorhiza_sagittata_10.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Ball-head waterleaf",
                           "scientificName":  "Hydrophyllum capitatum",
                           "family":  "Hydrophyllaceae",
                           "description":  "Hydrophyllum capitatum, is a species of waterleaf known by the common name ballhead waterleaf. It is native to Western North America from British Columbia to Utah.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Hydrophyllum_capitatum_3229.JPG/330px-Hydrophyllum_capitatum_3229.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mountain lady\u0027s slipper",
                           "scientificName":  "Cypripedium montanum",
                           "family":  "Orchidaceae",
                           "description":  "Cypripedium montanum is a member of the orchid genus Cypripedium. It is commonly known as large lady\u0027s slipper, mountain lady\u0027s slipper, white lady\u0027s slipper as well as moccasin flower. This latter is also the common name of Cypripedium acaule.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/Cypripedium_montanum_-_Flickr_002.jpg/330px-Cypripedium_montanum_-_Flickr_002.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Pacific serviceberry",
                           "scientificName":  "Amelanchier alnifolia",
                           "family":  "Rosaceae",
                           "description":  "Amelanchier alnifolia, the saskatoon berry, Pacific serviceberry, western serviceberry, western shadbush, or western juneberry, is a shrub native to North America. It is a member of the rose family, and bears an edible berry-like fruit.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Amelanchier_alnifolia_var._semiintegrifolia_4.jpg/330px-Amelanchier_alnifolia_var._semiintegrifolia_4.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sulfur buckwheat",
                           "scientificName":  "Eriogonum umbellatum",
                           "family":  "Polygonaceae",
                           "description":  "Eriogonum umbellatum is a species of wild buckwheat known by the common name sulphurflower buckwheat, or simply sulphur flower.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Eriogonum_umbellatum_4672.JPG/330px-Eriogonum_umbellatum_4672.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Desert yellow-daisy",
                           "scientificName":  "Erigeron linearis",
                           "family":  "Asteraceae",
                           "description":  "Erigeron linearis is a species of flowering plant in the family Asteraceae known by the common name desert yellow fleabane or narrow leaved fleabane. It is native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Erigeron_linearis_9773.JPG/330px-Erigeron_linearis_9773.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Rubus parviflorus",
                           "scientificName":  "Rubus parviflorus",
                           "family":  "Rosaceae",
                           "description":  "Rubus parviflorus, the fruit of which is commonly called the thimbleberry, western thimbleberry or redcap, is a species of Rubus with large hairy leaves and no thorns.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rubus_parviflorus_9481.JPG/330px-Rubus_parviflorus_9481.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Linearleaf phacelia",
                           "scientificName":  "Phacelia linearis",
                           "family":  "Hydrophyllaceae",
                           "description":  "Phacelia linearis, the linear-leaved phacelia or threadleaf phacelia, is a species of phacelia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Phacelia_linearis_9749.JPG/330px-Phacelia_linearis_9749.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bloodwort",
                           "scientificName":  "Achillea millefolium",
                           "family":  "Asteraceae",
                           "description":  "Achillea millefolium, commonly known as yarrow or common yarrow, is a flowering plant in the family Asteraceae. Growing to 1 metre tall, it is characterized by small whitish flowers, a tall stem of fernlike leaves, and a pungent odor.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Achillea_millefolium_%28bright%29.jpg/330px-Achillea_millefolium_%28bright%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Fairy-slipper orchid",
                           "scientificName":  "Calypso bulbosa",
                           "family":  "Orchidaceae",
                           "description":  "Calypso is a genus of orchids containing one species, Calypso bulbosa, known as the calypso orchid, fairy slipper or Venus\u0027s slipper. It is a perennial member of the orchid family found in undisturbed northern and montane forests. It has a small pink, purple, pinkish-purple, or red flower accented with a white lip, darker purple spottings, and yellow beard. The genus Calypso takes its name from the Greek signifying concealment, as they tend to favor sheltered areas on conifer forest floors. The specific epithet, bulbosa, refers to the bulb-like corms.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Calypso_bulbosa_5493.JPG/330px-Calypso_bulbosa_5493.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Oregon grape",
                           "scientificName":  "Mahonia aquifolium",
                           "family":  "Berberidaceae",
                           "description":  "Berberis aquifolium, the Oregon grape, holly-leaved barberry, or Mahonia, is a North American species of flowering plant in the family Berberidaceae. It is an evergreen shrub growing up to 3 metres (10 ft) tall and 1.5 m (5 ft) wide. It has pinnate leaves consisting of spiny leaflets, exhibiting dense clusters of yellow flowers in early spring, followed by dark bluish-black berries.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/Mahonia_aquifolium.jpg/330px-Mahonia_aquifolium.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Fireweed",
                           "scientificName":  "Chamaenerion angustifolium",
                           "family":  "Onagraceae",
                           "description":  "Chamaenerion angustifolium is a perennial herbaceous flowering plant in the willowherb family, Onagraceae. It is known in North America as fireweed and in the British Isles as both fireweed and rosebay willowherb. It is also known by the taxonomic synonyms Chamerion angustifolium and Epilobium angustifolium. It is native throughout the temperate Northern Hemisphere, including large parts of the boreal forests.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Maitohorsma_%28Epilobium_angustifolium%29.JPG/330px-Maitohorsma_%28Epilobium_angustifolium%29.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "False solomon\u0027s seal",
                           "scientificName":  "Maianthemum stellatum",
                           "family":  "Asparagaceae",
                           "description":  "Maianthemum stellatum (star-flowered, starry, or little false Solomon\u0027s seal, or simply false Solomon\u0027s seal; star-flowered lily-of-the-valley or starry false lily of the valley; is a species of flowering plant, native across North America. It has been found in northern Mexico, every Canadian province and territory except Nunavut, and in every US state except Hawaii and the states of the Southeast. It has little white buds in the spring, followed by delicate starry flowers, then green-and-black striped berries ripening to deep red or black in the fall.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/87/Maianthemum_stellatum_15290.JPG/330px-Maianthemum_stellatum_15290.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Hooker\u0027s fairybells",
                           "scientificName":  "Prosartes hookeri",
                           "family":  "Liliaceae",
                           "description":  "Prosartes hookeri is a North American species of flowering plants in the lily family known by the common names drops of gold and Hooker\u0027s fairy bells.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Prosartes_hookeri_2699.JPG/330px-Prosartes_hookeri_2699.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Olympic National Forest",
        "location":  "Washington, USA",
        "description":  "Olympic National Forest is a U.S. National Forest located in Washington. With an area of 628,115 acres (254,189 ha), it nearly surrounds Olympic National Park and the Olympic Mountain range. Olympic National Forest contains parts of Clallam, Grays Harbor, Jefferson, and Mason counties. The landscape of the national forest varies, from the temperate Olympic rain forest to the salt water fjord of Hood Canal to the peaks of Mt. Washington.",
        "plants":  [
                       {
                           "name":  "California rhododendron",
                           "scientificName":  "Rhododendron macrophyllum",
                           "family":  "Ericaceae",
                           "description":  "Rhododendron macrophyllum, also known as the Pacific rhododendron, California rose bay, California rhododendron, coast rhododendron or big leaf rhododendron, is a large-leaved species of Rhododendron native to the Pacific Coast of North America. It is the state flower of Washington.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/Rhododendron_macrophyllum_4861.JPG/330px-Rhododendron_macrophyllum_4861.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Coast trillium",
                           "scientificName":  "Trillium ovatum",
                           "family":  "Melanthiaceae",
                           "description":  "Trillium ovatum, commonly known as the Pacific trillium, western wakerobin, western white trillium, or western trillium, is a species of flowering plant in the family Melanthiaceae. It is the most widespread and abundant trillium in western North America. Its type specimen was gathered by Meriwether Lewis during the return trip of the Lewis and Clark Expedition in 1806.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Trillium_ovatum_-_Aldergrove_Regional_Park.jpg/330px-Trillium_ovatum_-_Aldergrove_Regional_Park.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "American twinflower",
                           "scientificName":  "Linnaea borealis",
                           "family":  "Caprifoliaceae",
                           "description":  "Linnaea borealis is a species of flowering plant in the family Caprifoliaceae. It is the only species in the genus Linnaea. It is a boreal to subarctic woodland subshrub, commonly known as twinflower.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Linnaea_borealis%2C_Altevatn%2C_Bardu%2C_Troms%2C_Norway_1.jpg/330px-Linnaea_borealis%2C_Altevatn%2C_Bardu%2C_Troms%2C_Norway_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cliff douglasia",
                           "scientificName":  "Androsace laevigata",
                           "family":  "Primulaceae",
                           "description":  "Androsace laevigata, synonym Douglasia laevigata, known as the cliff dwarf primrose, is a species of flowering plant in the primrose family, Primulaceae. It is native to the central Pacific coastal mountains of North America below 2,400 metres (8,000 ft) elevation. Its habitat includes cliffs, rocks, and alpine.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Androsace_laevigata_6235.jpg/330px-Androsace_laevigata_6235.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Candy-striped allotropa",
                           "scientificName":  "Allotropa virgata",
                           "family":  "Ericaceae",
                           "description":  "Allotropa virgata is in the family Ericaceae and is the only species of the genus Allotropa. It is a perennial plant that gets its common names from the distinct white and red or maroon stripes along its erect peduncle. It is a non-green plant, as it lacks chlorophyll, instead obtaining nutrition from neighboring green plants through a fungal intermediate.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Candystick_%287789749850%29.jpg/330px-Candystick_%287789749850%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Alaska bunchberry",
                           "scientificName":  "Cornus unalaschkensis",
                           "family":  "Cornaceae",
                           "description":  "Cornus × unalaschkensis is a species of flowering plant in the Cornaceae, the dogwood family. Common names for the plant include Alaskan bunchberry, western cordilleran bunchberry, or simply western bunchberry.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Cornus_unalaschkensis_9282.jpg/330px-Cornus_unalaschkensis_9282.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Giant bird\u0027s nest",
                           "scientificName":  "Pterospora andromedea",
                           "family":  "Ericaceae",
                           "description":  "Pterospora, commonly known as pinedrops, woodland pinedrops, Albany beechdrops, or giant bird\u0027s nest, is a North American genus in the subfamily Monotropoideae of the heath family, and includes only the species Pterospora andromedea. It grows as a mycoheterotroph in coniferous or mixed forests. It is widespread across much of Canada as well as the western and northeastern United States to Mexico. Along with Monotropa it is one of the more frequently encountered genera of the Monotropoideae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pterospora_andromedea_0472.JPG/330px-Pterospora_andromedea_0472.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Pipsissewa",
                           "scientificName":  "Chimaphila umbellata",
                           "family":  "Ericaceae",
                           "description":  "Chimaphila umbellata, the umbellate wintergreen, pipsissewa, or prince\u0027s pine, is a small perennial flowering plant found in dry woodlands, or sandy soils. It is native throughout the cool temperate Northern Hemisphere.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Chimaphila2.jpg/330px-Chimaphila2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Rubus parviflorus",
                           "scientificName":  "Rubus parviflorus",
                           "family":  "Rosaceae",
                           "description":  "Rubus parviflorus, the fruit of which is commonly called the thimbleberry, western thimbleberry or redcap, is a species of Rubus with large hairy leaves and no thorns.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rubus_parviflorus_9481.JPG/330px-Rubus_parviflorus_9481.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Olympic onion",
                           "scientificName":  "Allium crenulatum",
                           "family":  "Amaryllidaceae",
                           "description":  "Allium crenulatum, common name Olympic onion, is a plant species native to Oregon, Washington, and British Columbia. It grows in the Cascades, the Coast Ranges, the Olympic Mountains, the Wenatchee Mountains, and the mountains on Vancouver Island. There is one report from Alabama, but this needs verification. The species grows on talus slopes and in alpine tundra at elevations of 600–2500 m.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Allium_crenulatum_5231.JPG/330px-Allium_crenulatum_5231.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cascade biscuitroot",
                           "scientificName":  "Lomatium martindalei",
                           "family":  "Apiaceae",
                           "description":  "Lomatium martindalei is a species of flowering plant in the carrot family known by the common names Cascade desertparsley and coast range lomatium, native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Lomatium_martindalei_5221.JPG/330px-Lomatium_martindalei_5221.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Alpine cinquefoil",
                           "scientificName":  "Dasiphora fruticosa",
                           "family":  "Rosaceae",
                           "description":  "Dasiphora fruticosa is a species of hardy deciduous flowering shrub in the family Rosaceae, native to the cool temperate and subarctic regions of the northern hemisphere, often growing at high elevations in mountains. Dasiphora fruticosa is still widely referenced in the horticultural literature under its synonym Potentilla fruticosa. Common names include shrubby cinquefoil, golden hardhack, bush cinquefoil, shrubby five-finger, widdy, kuril tea and tundra rose.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Dasiphora_fruticosa_5698.jpg/330px-Dasiphora_fruticosa_5698.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cascade phlox",
                           "scientificName":  "Phlox diffusa",
                           "family":  "Polemoniaceae",
                           "description":  "Phlox diffusa is a species of phlox known by the common name spreading phlox. It is native to western North America from British Columbia to the southwestern United States to the Dakotas, where it grows in many types of habitat, including rocky, high elevation mountain slopes. It is a very compact mat-forming perennial herb growing in cushions or patches of short, decumbent stems. The linear, lance-shaped, or needle-like leaves are no more than 1.5 centimeters long and are oppositely arranged in bundles on the short stems. The inflorescence is a solitary tubular flower around a centimeter long. It has a flat white or pale pink or blue corolla with five lobes each just under a centimeter in length.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Phlox_diffusa_22156.JPG/330px-Phlox_diffusa_22156.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Red bilberry",
                           "scientificName":  "Vaccinium parvifolium",
                           "family":  "Ericaceae",
                           "description":  "Vaccinium parvifolium, the red huckleberry, is a species of Vaccinium native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Vaccinium_parvifolium_14911.JPG/330px-Vaccinium_parvifolium_14911.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common paintbrush",
                           "scientificName":  "Castilleja miniata",
                           "family":  "Orobanchaceae",
                           "description":  "Castilleja miniata is a species of Indian paintbrush known by the common name giant red paintbrush. It is native to western North America from Alaska to Ontario to California to New Mexico, where it grows usually in moist places in a wide variety of habitat types.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Castilleja_miniata_4898.JPG/330px-Castilleja_miniata_4898.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Buck\u0027s-beard",
                           "scientificName":  "Aruncus dioicus",
                           "family":  "Rosaceae",
                           "description":  "Aruncus dioicus, known as goat\u0027s beard, buck\u0027s-beard or bride\u0027s feathers, is a flowering herbaceous perennial plant in the family Rosaceae, found in Europe, Asia, and eastern and western North America. It is the type species of the genus Aruncus. It has alternate, pinnately compound leaves, on thin, stiff stems, with plumes of feathery white or cream flowers borne in summer.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Aruncus_dioicus_1549.JPG/330px-Aruncus_dioicus_1549.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mat saxifrage",
                           "scientificName":  "Saxifraga bronchialis",
                           "family":  "Saxifragaceae",
                           "description":  "Saxifraga bronchialis is a perennial herb in the family Saxifragaceae, with the common name matted saxifrage or spotted saxifrage. It is native to northern Asia and North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Saxifraga_bronchialis_iNat-44081133.jpg/330px-Saxifraga_bronchialis_iNat-44081133.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Hard-fern",
                           "scientificName":  "Struthiopteris spicant",
                           "family":  "Blechnaceae",
                           "description":  "Struthiopteris spicant, syn. Blechnum spicant, is a species of fern in the family Blechnaceae. It is known by the common names hard-fern or deer fern.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Blechnum_spicant_%28fertile_and_sterile_fronts%29.jpg/330px-Blechnum_spicant_%28fertile_and_sterile_fronts%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Rocky mountain honeysuckle",
                           "scientificName":  "Lonicera utahensis",
                           "family":  "Caprifoliaceae",
                           "description":  "Lonicera utahensis is a species of flowering plant in the honeysuckle family known by the common names Utah honeysuckle, red twinberry, and fly honeysuckle. It is native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Lonicera_utahensis_6356.JPG/330px-Lonicera_utahensis_6356.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Pacific serviceberry",
                           "scientificName":  "Amelanchier alnifolia",
                           "family":  "Rosaceae",
                           "description":  "Amelanchier alnifolia, the saskatoon berry, Pacific serviceberry, western serviceberry, western shadbush, or western juneberry, is a shrub native to North America. It is a member of the rose family, and bears an edible berry-like fruit.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Amelanchier_alnifolia_var._semiintegrifolia_4.jpg/330px-Amelanchier_alnifolia_var._semiintegrifolia_4.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    }
];

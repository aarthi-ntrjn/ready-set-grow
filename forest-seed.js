// Sample forests and plants, generated once from Wikipedia and GBIF (iNaturalist observations near each forest).
// Trees are excluded where Wikipedia identifies them; plants are frequently observed near the forest's center.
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
    },
    {
        "name":  "Gifford Pinchot National Forest",
        "location":  "Washington, USA",
        "description":  "Gifford Pinchot National Forest is a national forest located in southern Washington, managed by the United States Forest Service. With an area of 1.32 million acres (5,300 km2), it extends 116 km (72 mi) along the western slopes of Cascade Range from Mount Rainier National Park to the Columbia River. The forest straddles the crest of the South Cascades of Washington State, spread out over broad old-growth forests, high mountain meadows, several glaciers, and numerous volcanic peaks. The forest\u0027s highest point is at 12,276 ft (3,742 m) at the top of Mount Adams, the second-tallest volcano in the state after Rainier. Often found abbreviated GPNF on maps and in texts, it includes the 110,000-acre (450 km2) Mount St. Helens National Volcanic Monument, established by Congress in 1982.",
        "plants":  [
                       {
                           "name":  "Alaska bunchberry",
                           "scientificName":  "Cornus unalaschkensis",
                           "family":  "Cornaceae",
                           "description":  "Cornus × unalaschkensis is a species of flowering plant in the Cornaceae, the dogwood family. Common names for the plant include Alaskan bunchberry, western cordilleran bunchberry, or simply western bunchberry.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Cornus_unalaschkensis_9282.jpg/330px-Cornus_unalaschkensis_9282.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common pearlyeverlasting",
                           "scientificName":  "Anaphalis margaritacea",
                           "family":  "Asteraceae",
                           "description":  "Anaphalis margaritacea, commonly known as the western pearly everlasting or pearly everlasting, is an Asian and North American species of flowering perennial plant in the family Asteraceae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Anapahlis_margaritacea.jpg/330px-Anapahlis_margaritacea.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Threeleaved foamflower",
                           "scientificName":  "Tiarella trifoliata",
                           "family":  "Saxifragaceae",
                           "description":  "Tiarella trifoliata, the three-leaf foamflower, is a species of flowering plant in the family Saxifragaceae. The specific name trifoliata means \"having three leaflets\", a characteristic of two of the three recognized varieties. Also known as the laceflower or sugar-scoop, the species is found in shaded, moist woods in western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Tiarella_trifoliata_1461.JPG/330px-Tiarella_trifoliata_1461.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Indian basket grass",
                           "scientificName":  "Xerophyllum tenax",
                           "family":  "Melanthiaceae",
                           "description":  "Xerophyllum tenax is a species of plants in the corn lily family. It is known by several common names, including bear grass, soap grass, quip-quip, and Indian basket grass. Beargrass can grow to be a little over 1.2 metres (4 ft) tall when in a preferred habitat and ideal conditions. The plant typically blooms at irregular intervals, depending on environmental factors such as moisture and temperature.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Xerophyllum_tenax_-_Glacier_National_Park.jpg/330px-Xerophyllum_tenax_-_Glacier_National_Park.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Achlys",
                           "scientificName":  "Achlys triphylla",
                           "family":  "Berberidaceae",
                           "description":  "Achlys triphylla, with the common names deer foot, vanilla leaf, or sweet after death, is a plant species native to the mountains of the West Coast of North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Vanilla_Leaf_%285659254875%29.jpg/330px-Vanilla_Leaf_%285659254875%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Giant bird\u0027s nest",
                           "scientificName":  "Pterospora andromedea",
                           "family":  "Ericaceae",
                           "description":  "Pterospora, commonly known as pinedrops, woodland pinedrops, Albany beechdrops, or giant bird\u0027s nest, is a North American genus in the subfamily Monotropoideae of the heath family, and includes only the species Pterospora andromedea. It grows as a mycoheterotroph in coniferous or mixed forests. It is widespread across much of Canada as well as the western and northeastern United States to Mexico. Along with Monotropa it is one of the more frequently encountered genera of the Monotropoideae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Pterospora_andromedea_0472.JPG/330px-Pterospora_andromedea_0472.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mountain heliotrope",
                           "scientificName":  "Valeriana sitchensis",
                           "family":  "Caprifoliaceae",
                           "description":  "Valeriana sitchensis is a species of valerian known by the common name Sitka valerian. It is native to northwestern North America from Alaska and northern Canada to Montana to northern California, where it grows in many types of habitat, including moist mountain forests. In moist subalpine meadows, it is often one of the most common plants. This is a rhizomatous perennial herb producing a stout, erect stem to about 70 centimeters in maximum height, but known to exceed one meter at times. The leaves vary in size and shape, often having deep lobes or being composed of several leaflets. The inflorescence is a cyme of many white or pink-tinged flowers, each under a centimeter wide. The flower has five corolla lobes and three whiskery stamens protruding from the center.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/Mountain_Heliotrope_%283817470079%29_%28no_watermark%29.jpg/330px-Mountain_Heliotrope_%283817470079%29_%28no_watermark%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Pipsissewa",
                           "scientificName":  "Chimaphila umbellata",
                           "family":  "Ericaceae",
                           "description":  "Chimaphila umbellata, the umbellate wintergreen, pipsissewa, or prince\u0027s pine, is a small perennial flowering plant found in dry woodlands, or sandy soils. It is native throughout the cool temperate Northern Hemisphere.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Chimaphila2.jpg/330px-Chimaphila2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mountain spiraea",
                           "scientificName":  "Spiraea splendens",
                           "family":  "Rosaceae",
                           "description":  "Spiraea splendens is a shrub of the rose family (Rosaceae) native to the western mountains of North America, from California to British Columbia, commonly known as dense-flowered spiraea, rose meadowsweet, rosy spiraea, subalpine spiraea, and mountain spiraea. It is commonly found at elevations between 2,000 feet (610 m) and 11,000 feet (3,400 m) on inland mountain ranges. The plant is adapted to cold, moist, rocky slopes, subalpine forests and meadows.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Spiraea_splendens_21648.JPG/330px-Spiraea_splendens_21648.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Menzie\u0027s giant rattlesnake-plantain",
                           "scientificName":  "Goodyera oblongifolia",
                           "family":  "Orchidaceae",
                           "description":  "Goodyera oblongifolia is a species of orchid known by the common names western rattlesnake plantain and giant rattlesnake plantain. It is native to much of North America, particularly in the mountains of the western United States and Canada, from Alaska to northern Mexico, as well as in the Great Lakes region, Maine, Quebec and the Canadian Maritime Provinces.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Goodyera_oblongifolia_1.jpg/330px-Goodyera_oblongifolia_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Vine maple",
                           "scientificName":  "Acer circinatum",
                           "family":  "Sapindaceae",
                           "description":  "Acer circinatum, or vine maple, is a species of maple native to northwestern North America. Vine maple typically grows as a low-elevation coastal tree in temperate areas of high precipitation such as the west coast of Oregon and northern California, as well as the temperate rainforests of Washington and British Columbia. Vine maples play an important role in conserving the biodiversity of lowland ecosystems by enriching upper soil layers and providing habitat for other organisms.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Vine_Maple_leaves_and_flowers.jpg/330px-Vine_Maple_leaves_and_flowers.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Montana huckleberry",
                           "scientificName":  "Vaccinium membranaceum",
                           "family":  "Ericaceae",
                           "description":  "Vaccinium membranaceum is a species of flowering plant in the heath family Ericaceae, known by the common names thinleaf huckleberry, tall huckleberry, big huckleberry, mountain huckleberry, square-twig blueberry, and \"black huckleberry\".",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Mountain_Huckleberry_%2814891540149%29.jpg/330px-Mountain_Huckleberry_%2814891540149%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cone plant",
                           "scientificName":  "Hemitomes congestum",
                           "family":  "Ericaceae",
                           "description":  "Hemitomes is a monotypic genus of plants containing the single species Hemitomes congestum, which is known as gnome plant and cone plant. This rare and unusual plant is native to the west coast of North America from British Columbia to California, where it grows in dense, dark forests such as the redwood and Douglas-fir forests of the region. This is a small, fleshy, stemless perennial plant forming lumps in the leaf litter. It is white, yellowish, or reddish-pink in color, like Monotropa and other close relatives, little is known about the life cycle of the plant due to its rarity, but it probably obtains its nutrients by parasitizing fungi, that are part of the Russulaceae, in a similar manner to the rest of its tribe of the Monotropeae, so it lacks the green of chlorophyll. It grows from a rhizome with fragile roots and its form is covered in sparse scales which are the rudimentary leaves. An inflorescence emerges on a thick stalk from the soil bearing solitary to densely bunched flowers. The flowers have ragged yellowish or pinkish petals and contain hairs and large rounded yellow stigmas. The fruit is a fleshy white berry.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Hemitomes_congestum_PCR.jpg/330px-Hemitomes_congestum_PCR.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Salmonberry",
                           "scientificName":  "Rubus spectabilis",
                           "family":  "Rosaceae",
                           "description":  "Rubus spectabilis, the salmonberry, is a species of bramble native to the west coast of North America. Its fruit is typically yellow-orange or red, resembling raspberries. The plant grows in the wild, and is not cultivated.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Salmonberry_%287303689554%29.jpg/330px-Salmonberry_%287303689554%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cascade oregon-grape",
                           "scientificName":  "Mahonia nervosa",
                           "family":  "Berberidaceae",
                           "description":  "Berberis nervosa, commonly known as dwarf Oregon-grape, Cascade barberry, Cascade Oregon-grape, or dull Oregon-grape, is a North American flowering plant.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Mahonia_nervosa_-_Oregon_grape.jpg/330px-Mahonia_nervosa_-_Oregon_grape.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Aleutian maidenhair",
                           "scientificName":  "Adiantum aleuticum",
                           "family":  "Pteridaceae",
                           "description":  "Adiantum aleuticum, the western maidenhair fern or Aleutian maidenhair, is a species of deciduous fern in the genus Adiantum.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Adiantum_pedatum_09905.JPG/330px-Adiantum_pedatum_09905.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Avalanche lily",
                           "scientificName":  "Erythronium montanum",
                           "family":  "Liliaceae",
                           "description":  "Erythronium montanum, the avalanche lily or white avalanche lily, is a member of the lily family native to coastal British Columbia and the alpine and subalpine Olympic and Cascade Ranges of the Pacific Northwest of Washington and Oregon.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Erythronium_montanum_5926.JPG/330px-Erythronium_montanum_5926.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Queen\u0027s cup",
                           "scientificName":  "Clintonia uniflora",
                           "family":  "Liliaceae",
                           "description":  "Clintonia uniflora, commonly known as bride\u0027s bonnet, queen\u0027s cup, or bead lily, is a species of flowering plant in the lily family Liliaceae. The specific epithet uniflora means \"one-flowered\", a characteristic that distinguishes this species from others in the genus Clintonia. For this reason, it is also known as the single-flowered clintonia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Clintonia_uniflora_9062.JPG/330px-Clintonia_uniflora_9062.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Mount Baker–Snoqualmie National Forest",
        "location":  "Washington, USA",
        "description":  "The Mount Baker–Snoqualmie National Forest is a National Forest in Washington extending more than 140 miles (230 km) along the western slopes of the Cascade Range from the Canada–US border to the northern boundary of Mount Rainier National Park. It is administered by the United States Forest Service, with the forest\u0027s headquarters in South Everett. Local ranger district offices are located in Sedro-Woolley, Darrington, Skykomish, North Bend and Enumclaw.",
        "plants":  [
                       {
                           "name":  "Coast trillium",
                           "scientificName":  "Trillium ovatum",
                           "family":  "Melanthiaceae",
                           "description":  "Trillium ovatum, commonly known as the Pacific trillium, western wakerobin, western white trillium, or western trillium, is a species of flowering plant in the family Melanthiaceae. It is the most widespread and abundant trillium in western North America. Its type specimen was gathered by Meriwether Lewis during the return trip of the Lewis and Clark Expedition in 1806.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Trillium_ovatum_-_Aldergrove_Regional_Park.jpg/330px-Trillium_ovatum_-_Aldergrove_Regional_Park.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Salmonberry",
                           "scientificName":  "Rubus spectabilis",
                           "family":  "Rosaceae",
                           "description":  "Rubus spectabilis, the salmonberry, is a species of bramble native to the west coast of North America. Its fruit is typically yellow-orange or red, resembling raspberries. The plant grows in the wild, and is not cultivated.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Salmonberry_%287303689554%29.jpg/330px-Salmonberry_%287303689554%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Devil\u0027s club",
                           "scientificName":  "Oplopanax horridus",
                           "family":  "Araliaceae",
                           "description":  "Devil\u0027s club or Devil\u0027s walking stick is a large understory shrub native to the rainforests of the Pacific Northwest, but also disjunct on islands in Lake Superior. It is noted for its large palmate leaves and erect, woody stems covered in noxious and irritating spines. It is also known as Alaskan ginseng and similar names, although it is not a true ginseng. In Tlingit it is known as S’áxt’.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Oplopanax_horridus_%28Devils_Club%29_9x6_499.jpg/330px-Oplopanax_horridus_%28Devils_Club%29_9x6_499.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Queen\u0027s cup",
                           "scientificName":  "Clintonia uniflora",
                           "family":  "Liliaceae",
                           "description":  "Clintonia uniflora, commonly known as bride\u0027s bonnet, queen\u0027s cup, or bead lily, is a species of flowering plant in the lily family Liliaceae. The specific epithet uniflora means \"one-flowered\", a characteristic that distinguishes this species from others in the genus Clintonia. For this reason, it is also known as the single-flowered clintonia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Clintonia_uniflora_9062.JPG/330px-Clintonia_uniflora_9062.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Hard-fern",
                           "scientificName":  "Struthiopteris spicant",
                           "family":  "Blechnaceae",
                           "description":  "Struthiopteris spicant, syn. Blechnum spicant, is a species of fern in the family Blechnaceae. It is known by the common names hard-fern or deer fern.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Blechnum_spicant_%28fertile_and_sterile_fronts%29.jpg/330px-Blechnum_spicant_%28fertile_and_sterile_fronts%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bleeding-heart",
                           "scientificName":  "Dicentra formosa",
                           "family":  "Papaveraceae",
                           "description":  "Dicentra formosa is a species of flowering plant in the poppy family, Papaveraceae. With its fern-like foliage and inflorescence of drooping pink, purple, yellow or cream \"hearts\", this species is native to the Pacific Northwest of North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Dicentra_formosa_6897.JPG/330px-Dicentra_formosa_6897.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "False lily of the valley",
                           "scientificName":  "Maianthemum dilatatum",
                           "family":  "Asparagaceae",
                           "description":  "Maianthemum dilatatum is a common rhizomatous perennial flowering plant that is native to western North America from northern California to the Aleutian Islands, and Asia across the Kamchatka Peninsula, Japan, and Korea. It grows in coastal temperate rainforests, and is often the dominant groundcover plant in Sitka Spruce forests.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b9/Maianthemum_dilatatum_0764.JPG/330px-Maianthemum_dilatatum_0764.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Menzie\u0027s giant rattlesnake-plantain",
                           "scientificName":  "Goodyera oblongifolia",
                           "family":  "Orchidaceae",
                           "description":  "Goodyera oblongifolia is a species of orchid known by the common names western rattlesnake plantain and giant rattlesnake plantain. It is native to much of North America, particularly in the mountains of the western United States and Canada, from Alaska to northern Mexico, as well as in the Great Lakes region, Maine, Quebec and the Canadian Maritime Provinces.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Goodyera_oblongifolia_1.jpg/330px-Goodyera_oblongifolia_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sitka columbine",
                           "scientificName":  "Aquilegia formosa",
                           "family":  "Ranunculaceae",
                           "description":  "Aquilegia formosa, the crimson columbine, western columbine, sitka columbine, or (ambiguously) \"red columbine\", is a common wildflower native to western North America, from Alaska to Baja California, and eastward to Montana and Wyoming.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Aquilegia_formosa_6742.JPG/330px-Aquilegia_formosa_6742.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Pacific sword fern",
                           "scientificName":  "Polystichum munitum",
                           "family":  "Dryopteridaceae",
                           "description":  "Polystichum munitum, the western swordfern, is an evergreen perennial fern native to western North America, where it is one of the most abundant ferns in forested areas. It occurs along the Pacific coast from southeastern Alaska to southern California, and also inland east to southeastern British Columbia, northern Idaho and western Montana, with disjunctive populations in northern British Columbia, Canada; the Black Hills in South Dakota, United States; and Guadalupe Island off of Baja California, Mexico. Western swordfern is known to have locally naturalized in parts of Great Britain and Ireland.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Polystichum_munitum_%28Jami_Dwyer%29_001.jpg/330px-Polystichum_munitum_%28Jami_Dwyer%29_001.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Creeping raspberry",
                           "scientificName":  "Rubus pedatus",
                           "family":  "Rosaceae",
                           "description":  "Rubus pedatus is an Asian and North American species of raspberry known under the common names five-leaved bramble, strawberryleaf raspberry and creeping raspberry.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Rubus_pedatus_1.jpg/330px-Rubus_pedatus_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "British columbia wildginger",
                           "scientificName":  "Asarum caudatum",
                           "family":  "Aristolochiaceae",
                           "description":  "Asarum caudatum is a plant native to rich moist forests of western North America. It has heart-shaped leaves and a three-lobed purplish flower.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Asarum_caudatum_10993.JPG/330px-Asarum_caudatum_10993.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Rubus parviflorus",
                           "scientificName":  "Rubus parviflorus",
                           "family":  "Rosaceae",
                           "description":  "Rubus parviflorus, the fruit of which is commonly called the thimbleberry, western thimbleberry or redcap, is a species of Rubus with large hairy leaves and no thorns.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Rubus_parviflorus_9481.JPG/330px-Rubus_parviflorus_9481.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common club moss",
                           "scientificName":  "Lycopodium clavatum",
                           "family":  "Lycopodiaceae",
                           "description":  "Lycopodium clavatum is the most widespread species in the genus Lycopodium in the clubmoss family.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Lycopodium_clavatum_151207.jpg/330px-Lycopodium_clavatum_151207.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Red bilberry",
                           "scientificName":  "Vaccinium parvifolium",
                           "family":  "Ericaceae",
                           "description":  "Vaccinium parvifolium, the red huckleberry, is a species of Vaccinium native to western North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Vaccinium_parvifolium_14911.JPG/330px-Vaccinium_parvifolium_14911.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common pearlyeverlasting",
                           "scientificName":  "Anaphalis margaritacea",
                           "family":  "Asteraceae",
                           "description":  "Anaphalis margaritacea, commonly known as the western pearly everlasting or pearly everlasting, is an Asian and North American species of flowering perennial plant in the family Asteraceae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Anapahlis_margaritacea.jpg/330px-Anapahlis_margaritacea.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Tongass National Forest",
        "location":  "Alaska, USA",
        "description":  "The Tongass National Forest in Southeast Alaska is the largest U.S. National Forest at 16.7 million acres, an expanse larger than 10 U.S. states and 75 U.N. member nations. Most of its area is temperate rain forest and is remote enough to be home to many species of endangered and rare flora and fauna. The Tongass, which is managed by the United States Forest Service, encompasses islands of the Alexander Archipelago, fjords and glaciers, and peaks of the Coast Mountains. An international border with Canada runs along the crest of the Boundary Ranges of the Coast Mountains. The forest is administered from Forest Service headquarters offices in Ketchikan. There are local ranger district offices located in Craig, Hoonah, Juneau, Ketchikan, Petersburg, Sitka, Thorne Bay, Wrangell, and Yakutat.",
        "plants":  [
                       {
                           "name":  "White bog orchid",
                           "scientificName":  "Platanthera dilatata",
                           "family":  "Orchidaceae",
                           "description":  "Platanthera dilatata, known as tall white bog orchid, bog candle, or boreal bog orchid is a species of orchid, a flowering plant in the family Orchidaceae, native to North America. It was first formally described in 1813 by Frederick Traugott Pursh as Orchis dilatata.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Platanthera_dilatata_-_Flickr_004.jpg/330px-Platanthera_dilatata_-_Flickr_004.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Northern crane\u0027s-bill",
                           "scientificName":  "Geranium erianthum",
                           "family":  "Geraniaceae",
                           "description":  "Geranium erianthum, the woolly geranium, is a flowering plant found in China, Japan, Russia, North America and England. Within its range, it is often known as \"wild geranium\" or \"cranesbill\", but note that these common names are also used for several other species within the genus Geranium.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Geranium_erianthum_8503.JPG/330px-Geranium_erianthum_8503.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Beach strawberry",
                           "scientificName":  "Fragaria chiloensis",
                           "family":  "Rosaceae",
                           "description":  "Fragaria chiloensis, the beach strawberry, Chilean strawberry, or coastal strawberry, is one of two species of wild strawberry that were hybridized to create the modern garden strawberry. It is native to the Pacific Ocean coasts of North and South America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Fragariachileonsis.jpg/330px-Fragariachileonsis.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Largehead sedge",
                           "scientificName":  "Carex macrocephala",
                           "family":  "Cyperaceae",
                           "description":  "Carex macrocephala, the big-head sedge or largehead sedge, is a species of flowering plant in the family Cyperaceae. It is found on the beaches and dunes of the northern Pacific; Japan, Primorsky Krai, Sakhalin, the Kurils and Kamchatka in the Russian Far East, and Alaska, British Columbia, Washington state and Oregon in North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/USFWS_carex_macrocephala_%2823830602115%29.jpg/330px-USFWS_carex_macrocephala_%2823830602115%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dark-throat shootingstar",
                           "scientificName":  "Dodecatheon pulchellum",
                           "family":  "Primulaceae",
                           "description":  "Primula pauciflora, the pretty shooting star, few-flowered shooting star, dark throat shooting star or prairie shooting star, is a species of flowering plant in the primula family Primulaceae. It is a widespread and very variable species, native to western North America, from Subarctic America to Mexico, often in xeric and desert habitats. It is found in the Great Basin Deserts and Mojave Desert. Its synonyms include Dodecatheon pauciflorum and Dodecatheon pulchellum.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Dodecatheon_pulchellum_ssp_pulchellum_2.jpg/330px-Dodecatheon_pulchellum_ssp_pulchellum_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Baneberry",
                           "scientificName":  "Actaea rubra",
                           "family":  "Ranunculaceae",
                           "description":  "Actaea rubra, the red baneberry or chinaberry, is a poisonous herbaceous flowering plant in the family Ranunculaceae, native to North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Actaea_rubra_kz03.jpg/330px-Actaea_rubra_kz03.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Alpinebog swertia",
                           "scientificName":  "Swertia perennis",
                           "family":  "Gentianaceae",
                           "description":  "Swertia perennis is a species of flowering plant in the gentian family known by the common names felwort and star swertia. It is native to several regions of the northern hemisphere, including much of Eurasia and western North America. It is a plant of wetlands, particularly calcareous fens. It is common to abundant in many areas, but it is known to be negatively impacted by habitat fragmentation and other habitat destruction, and human activity has led to its extirpation from some areas where it was once common. It is a perennial herb producing usually one erect stem growing 10 to 50 centimeters tall. The basal leaves are spoon-shaped with rounded tips, and leaves higher on the plant are widely lance-shaped or somewhat oval, with pointed tips. The inflorescence is an open panicle of flowers atop the stem. Each flower has a calyx of four or five pointed sepals and a corolla of four or five pointed lobes each up to 1.3 centimeters long. The corolla is dull blue to violet in color with darker purplish veining or stippling. There are two rounded nectary pits at the base of each lobe of the corolla. Stamens tipped with large anthers surround a central ovary.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Sumpfenzian_01.JPG/330px-Sumpfenzian_01.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Common yellow rattle",
                           "scientificName":  "Rhinanthus minor",
                           "family":  "Orobanchaceae",
                           "description":  "Rhinanthus minor, known as yellow rattle, is a herbaceous wildflower in the genus Rhinanthus in the broomrape family. It has circumpolar distribution in Europe, Russia, western Asia, and northern North America. An annual plant, yellow rattle grows up to 10–50 centimetres (3.9–19.7 in) tall, with upright stems and opposite, simple leaves. The fruit is a dry capsule, with loose, rattling seeds.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/20170517Rhinanthus_minor6.jpg/330px-20170517Rhinanthus_minor6.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Variegated horsetail",
                           "scientificName":  "Equisetum variegatum",
                           "family":  "Equisetaceae",
                           "description":  "Equisetum variegatum, commonly known as variegated horsetail or variegated scouring rush, is a species of vascular plant in the horsetail family Equisetaceae. Like all horsetails, it is a type of fern. It is native to the northern hemisphere where it has a circumpolar distribution.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Flower-center130935.jpg/330px-Flower-center130935.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sitka columbine",
                           "scientificName":  "Aquilegia formosa",
                           "family":  "Ranunculaceae",
                           "description":  "Aquilegia formosa, the crimson columbine, western columbine, sitka columbine, or (ambiguously) \"red columbine\", is a common wildflower native to western North America, from Alaska to Baja California, and eastward to Montana and Wyoming.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Aquilegia_formosa_6742.JPG/330px-Aquilegia_formosa_6742.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Eschscholtz\u0027s hairy rockcress",
                           "scientificName":  "Arabis eschscholtziana",
                           "family":  "Brassicaceae",
                           "description":  "Arabis hirsuta, known as hairy rock-cress, is a flowering plant in the family Brassicaceae. In previous North American works, this species has been broadly defined to include plants native to Europe, Asia, and the northern half of North America, but is now more often restricted to a narrower subgroup restricted to Europe.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Arabis_hirsuta_-_Keila.jpg/330px-Arabis_hirsuta_-_Keila.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Scouring-rush",
                           "scientificName":  "Equisetum praealtum",
                           "family":  "Equisetaceae",
                           "description":  "Equisetum praealtum, the scouringrush horsetail, is a species of Equisetum (horsetail) native to North America and northeastern Asia. It was formerly widely treated as a subspecies or variety of the European and west Asian species Equisetum hyemale, and still is by some authorities.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Equisetum_praealtum_along_Columbia_River_at_Spanish_Castle_1.jpg/330px-Equisetum_praealtum_along_Columbia_River_at_Spanish_Castle_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Slender nettle",
                           "scientificName":  "Urtica gracilis",
                           "family":  "Urticaceae",
                           "description":  "Urtica gracilis, commonly known as the slender nettle, tall nettle, or American stinging nettle, is a perennial plant without woody stems that is well known for the unpleasant stinging hairs on its leaves and stems. It is native to much of the North American continent from Guatemala northwards and temperate areas of South America. It is easily confused with the visually very similar Eurasian species Urtica dioica and is still listed in some resources as a subspecies of this plant. However, genetic analysis and experiments show that they are genetically distinct.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Urtica_dioica_gracilis_%285107357421%29.jpg/330px-Urtica_dioica_gracilis_%285107357421%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common northern sweet grass",
                           "scientificName":  "Anthoxanthum nitens",
                           "family":  "Poaceae",
                           "description":  "Hierochloe odorata or Anthoxanthum nitens is an aromatic herb native to Northern Eurasia and North America. It is considered sacred by many Indigenous peoples in Canada and the United States. It is used as a smudge in herbal medicine and in the production of distilled beverages. It owes its distinctive sweet scent to the presence of coumarin.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Hierochloe_odorata_%28USDA%29.jpg/330px-Hierochloe_odorata_%28USDA%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Arctic blackberry",
                           "scientificName":  "Rubus arcticus",
                           "family":  "Rosaceae",
                           "description":  "Rubus arcticus, the Arctic bramble or Arctic raspberry, Nagoonberry, or nectarberry is a species of slow-growing bramble belonging to the rose family, found in Arctic and alpine regions in the Northern Hemisphere. It has been used to create hybrid cultivated raspberries, the so-called nectar raspberries.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Rubus_arcticus.jpg/330px-Rubus_arcticus.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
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
                           "name":  "Alaskan bellflower",
                           "scientificName":  "Campanula alaskana",
                           "family":  "Campanulaceae",
                           "description":  "Campanula alaskana, the Alaska bellflower, is a species of flowering plant in the family Campanulaceae, native to north-western North America. It was first described by Asa Gray in 1886 as Campanula rotundifolia var. alaskana and elevated to a full species by William Wright in 1918.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Campanula_alaskana_401860504.jpg/330px-Campanula_alaskana_401860504.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Spathulate botrychium",
                           "scientificName":  "Botrychium spathulatum",
                           "family":  "Ophioglossaceae",
                           "description":  "Botrychium spathulatum is a species of moonwort fern native to North America.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/BB-0008_Botrychium_neglectum.png/330px-BB-0008_Botrychium_neglectum.png?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sea sacks",
                           "scientificName":  "Halosaccion glandiforme",
                           "family":  "Palmariaceae",
                           "description":  "Halosaccion glandiforme, also known as sea sacs or sea grapes, is a species of red algae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Halosaccion_glandiforme.jpg/330px-Halosaccion_glandiforme.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Gunung Leuser National Park",
        "location":  "Sumatra, Indonesia",
        "description":  "Gunung Leuser National Park is a national park covering 7,927 km2 in northern Sumatra, Indonesia, straddling the border of Aceh and North Sumatra provinces, a fourth portion and three-fourths portion, respectively. The national park, settled in the Barisan mountain range, is named after Mount Leuser (3,119 m), and protects a wide range of ecosystems. An orangutan sanctuary at Bukit Lawang is located within the park. Together with Bukit Barisan Selatan and Kerinci Seblat National Parks, it forms a World Heritage Site, the Tropical Rainforest Heritage of Sumatra.",
        "plants":  [
                       {
                           "name":  "Rhaphidophora foraminifera",
                           "scientificName":  "Rhaphidophora foraminifera",
                           "family":  "Araceae",
                           "description":  "Rhaphidophora foraminifera is a species of flowering plant in the family Araceae. It is native to Borneo, Sumatra and Peninsular Malaysia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Rhaphidophora_foraminifera.jpg/330px-Rhaphidophora_foraminifera.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "African coromandel",
                           "scientificName":  "Asystasia intrusa",
                           "family":  "Acanthaceae",
                           "description":  "Asystasia intrusa, also known as African coromandel, is a species of flowering plant in the family Acanthaceae, first described in 1775 by Forsskal. It is a scrambling annual or subshrub that grows mainly in seasonally dry tropical regions. The species is native to large parts of Tropical and Southern Africa, the Arabian Peninsula, Madagascar, and nearby islands. It has also been introduced to parts of Asia and the Americas, including China, Taiwan, Costa Rica, and Venezuela.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Asystasia_intrusa_-_Gannu03_-_345967920.jpeg/330px-Asystasia_intrusa_-_Gannu03_-_345967920.jpeg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Philippine waxflower",
                           "scientificName":  "Etlingera elatior",
                           "family":  "Zingiberaceae",
                           "description":  "Etlingera elatior is a species of herbaceous perennial plant in the family Zingiberaceae, native to the Malay Peninsular, the islands of Indonesia and New Guinea of the Malesia bioregion.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Etlingera_elatior2.jpg/330px-Etlingera_elatior2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Madamfate",
                           "scientificName":  "Hippobroma longiflora",
                           "family":  "Campanulaceae",
                           "description":  "Hippobroma longiflora, also called Star of Bethlehem or madamfate, is a flowering plant in the family Campanulaceae. It is the only species in the genus Hippobroma. It is endemic to Jamaica in the West Indies, but has become naturalised across the American tropics, Madagascar, southern and southeastern Asia, and Oceania.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Hippobroma_longiflora%2C_Portland_Parish%2C_Jamaica_1.jpg/330px-Hippobroma_longiflora%2C_Portland_Parish%2C_Jamaica_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Rhizanthes lowii",
                           "scientificName":  "Rhizanthes lowii",
                           "family":  "Rafflesiaceae",
                           "description":  "Rhizanthes lowii is a species of parasitic flowering plant without leaves, stems, roots, or photosynthetic tissue. It grows on the roots of the Tetrastigma vine. It includes the specimens with the largest measured flowers in Rhizanthes, from 25 to 43 cm across. The flowers are endothermic, not only producing their own heat, but they also have the rare ability to regulate their own temperature.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Rhizanthes_lowii_as_Brugmansia_lowii_in_Fawcett_1886.jpg/330px-Rhizanthes_lowii_as_Brugmansia_lowii_in_Fawcett_1886.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "False bird of paradise",
                           "scientificName":  "Heliconia rostrata",
                           "family":  "Heliconiaceae",
                           "description":  "Heliconia rostrata, the hanging lobster claw or false bird of paradise, is a herbaceous perennial plant native to El Salvador, Peru, Bolivia, Colombia, Venezuela, Costa Rica, and Ecuador, and naturalized in Puerto Rico. It is found in tropical rainforests, as it thrives in warm and humid environments. The inflorescences of many other heliconias grow vertically, facing upwards, their cup-shaped bracts storing water for birds and insects. This plant, however, has pendulous inflorescences with the bracts facing downwards, the flowers nestled underneath. Without the collection of rainwater in the bracts, the flowers within them provide a source of undiluted nectar.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Heliconia_rostrata_4.jpg/330px-Heliconia_rostrata_4.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Indian taro",
                           "scientificName":  "Leucocasia gigantea",
                           "family":  "Araceae",
                           "description":  "Leucocasia gigantea, also called the giant elephant ear or Indian taro, is a species of flowering plant. It is a 1.5–3 m tall aroid plant with a large, fibrous corm, producing at its apex a whorl of thick, green leaves. It is the sole species in genus Leucocasia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Gardenology.org-IMG_7621_qsbg11mar.jpg/330px-Gardenology.org-IMG_7621_qsbg11mar.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dragon-scale fern",
                           "scientificName":  "Pyrrosia piloselloides",
                           "family":  "Polypodiaceae",
                           "description":  "Pyrrosia piloselloides, also known as the Dragon-scale fern, is a fern first published in 1974. Native to a wide range from Southwest India to Japan and Papuasia, it is an epiphytic fern that primarily grows in wet tropical biomes. The species is characterized by its dimorphic fronds and rhizomes covered in scales. It has distinct star-like hairs that cover its fronds.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Pyrrosia_piloselloides_2.jpg/330px-Pyrrosia_piloselloides_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Willdenow\u0027s spikemoss",
                           "scientificName":  "Selaginella willdenowii",
                           "family":  "Selaginellaceae",
                           "description":  "Selaginella willdenowii is a species of vascular plant in the Selaginellaceae family. It is a spikemoss known by the common names Willdenow\u0027s spikemoss and peacock fern due to its iridescent blue leaves. Like other Selaginallales, it is fern ally and not a true fern.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Iridescent_fern.jpg/330px-Iridescent_fern.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Hawai\u0027i birdnest fern",
                           "scientificName":  "Asplenium nidus",
                           "family":  "Aspleniaceae",
                           "description":  "Asplenium nidus is an epiphytic species of fern in the family Aspleniaceae, native to tropical southeastern Asia, eastern Australia, Hawaii, Polynesia, Christmas Island, India, and eastern Africa. It is known by the common names bird\u0027s-nest fern or simply nest fern.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Asplenium_nidus_%28Bukidnon%2C_Philippines%29_02.jpg/330px-Asplenium_nidus_%28Bukidnon%2C_Philippines%29_02.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Boston horsetail",
                           "scientificName":  "Equisetum ramosissimum",
                           "family":  "Equisetaceae",
                           "description":  "Equisetum ramosissimum Desf., known as branched horsetail, is a species of evergreen horsetail.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Equisetum_ramosissimum_Enfoque_2010-7-17_SierradeAlfacar.jpg/330px-Equisetum_ramosissimum_Enfoque_2010-7-17_SierradeAlfacar.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Philippine ground orchid",
                           "scientificName":  "Spathoglottis plicata",
                           "family":  "Orchidaceae",
                           "description":  "Spathoglottis plicata, commonly known as the Philippine ground orchid, or large purple orchid is an evergreen, terrestrial plant with crowded pseudobulbs, three or four large, pleated leaves and up to forty resupinate, pink to purple flowers. It is found from tropical and subtropical Asia to Australia and the western Pacific including Tonga and Samoa.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/FatuIva_OrchidaceaeSpathoglottisPlicata_20061111.JPG/330px-FatuIva_OrchidaceaeSpathoglottisPlicata_20061111.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Devil\u0027s-fig",
                           "scientificName":  "Solanum torvum",
                           "family":  "Solanaceae",
                           "description":  "Solanum torvum, also known as pendejera, turkey berry, devil\u0027s fig, pea eggplant, platebrush or susumber, is a bushy, erect and spiny perennial plant used horticulturally as a rootstock for eggplant. Grafted plants are very vigorous and tolerate diseases affecting the root system, thus allowing the crop to continue for a second year.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg/330px-Solanum_torvum_at_Kampung_Bukit_Jagong_20230629_173035.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Action plant",
                           "scientificName":  "Mimosa pudica",
                           "family":  "Fabaceae",
                           "description":  "Mimosa pudica is a creeping annual or perennial flowering plant of the pea/legume family Fabaceae. It is often grown for its curiosity value: the sensitive compound leaves quickly fold inward and droop when touched or shaken and re-open a few minutes later. For this reason, this species is commonly cited as an example of rapid plant movement. Like a number of other plant species, it undergoes changes in leaf orientation termed \"sleep\" or nyctinastic movement. The foliage closes during darkness and reopens in light. This was first studied by French scientist Jean-Jacques d\u0027Ortous. In the UK it has gained the Royal Horticultural Society\u0027s Award of Garden Merit.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Mimosa_pudica_in_September_month.jpg/330px-Mimosa_pudica_in_September_month.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Japanese poinsettia",
                           "scientificName":  "Euphorbia heterophylla",
                           "family":  "Euphorbiaceae",
                           "description":  "Euphorbia heterophylla, also known under the common names of Mexican fireplant, painted euphorbia, Japanese poinsettia, paintedleaf, painted spurge and milkweed, is a plant belonging to the Euphorbiaceae or spurge family.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Euphorbia_heterophylla_with_cyathia.JPG/330px-Euphorbia_heterophylla_with_cyathia.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Broad-leaf fern",
                           "scientificName":  "Dipteris conjugata",
                           "family":  "Dipteridaceae",
                           "description":  "Dipteris conjugata is a species of fern in the family Dipteridaceae. It has a rhizome, and 2-3 tall stems with mid green or dark green fronds, which have several divisions to toothed lobes. It is grows in clearings, mountain ridges and in forest margins, from tropical and temperate Asia, northern Queensland in Australia and some islands in the Pacific Ocean. It has limited native medicinal uses.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Dipteris_conjugata_%E7%A0%B4%E5%82%98%E8%95%A8_001_%28%E5%A4%A9%E5%95%8F%29.jpg/330px-Dipteris_conjugata_%E7%A0%B4%E5%82%98%E8%95%A8_001_%28%E5%A4%A9%E5%95%8F%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Eulophia zollingeri",
                           "scientificName":  "Eulophia zollingeri",
                           "family":  "Orchidaceae",
                           "description":  "Eulophila zollingeri, commonly known as the carrion orchid or 无叶美冠兰 , is a plant in the orchid family and is native to areas from tropical and subtropical Asia to Queensland, Australia. It is a leafless, brownish terrestrial orchid with up to forty reddish brown, sharply scented flowers with a dark red and yellow labellum. It grows in decaying wood in and near rainforests.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Eulophia_zollingeri.jpg/330px-Eulophia_zollingeri.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Flask-shaped pitcher plant",
                           "scientificName":  "Nepenthes ampullaria",
                           "family":  "Nepenthaceae",
                           "description":  "Nepenthes ampullaria is a very distinctive and widespread species of tropical pitcher plant, present in Borneo, the Maluku Islands, New Guinea, Peninsular Malaysia, Singapore, Sumatra, and Thailand.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Nep_amp_295.jpg/330px-Nep_amp_295.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Hellenia speciosa",
                           "scientificName":  "Hellenia speciosa",
                           "family":  "Costaceae",
                           "description":  "Hellenia speciosa, or crêpe ginger, is a species of flowering plant in the family Costaceae. It is a herbaceous perennial rhizomatous geophyte which is also known by Cheilocostus speciosus and other botanical names.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Hellenia_speciosa_%282767164549%29.jpg/330px-Hellenia_speciosa_%282767164549%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dixie silverback fern",
                           "scientificName":  "Pityrogramma calomelanos",
                           "family":  "Pteridaceae",
                           "description":  "Pityrogramma calomelanos, commonly known as the silver fern, is a rhizomatous geophyte or lithophyte native to Mexico and Tropical America. It grows mainly in subtropical regions and has been introduced widely across Asia, Africa, and Pacific islands.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Pityrogramma_calomelanos_-_Gannu03_-_228638684.jpeg/330px-Pityrogramma_calomelanos_-_Gannu03_-_228638684.jpeg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Ujung Kulon National Park",
        "location":  "Java, Indonesia",
        "description":  "Ujung Kulon National Park is a national park at the westernmost tip of Java, located in Sumur District of Pandeglang Regency, part of Banten province in Indonesia. It once included the volcanic island group of Krakatoa in Lampung province, although current maps have suggested the Krakatoa island group as its own protected area, the Pulau Anak Krakatau Marine Nature Reserve.",
        "plants":  [
                       {
                           "name":  "Mangrove palm",
                           "scientificName":  "Nypa fruticans",
                           "family":  "Arecaceae",
                           "description":  "Nypa fruticans, commonly known as the nipa palm or mangrove palm, is a species of palm native to the coastlines and estuarine habitats of the Indian and Pacific Oceans. It is the only palm considered adapted to the mangrove biome. The genus Nypa and the subfamily Nypoideae are monotypic taxa because this species is their only member.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Nipa_palms.jpg/330px-Nipa_palms.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Begonia vine",
                           "scientificName":  "Cissus discolor",
                           "family":  "Vitaceae",
                           "description":  "Cissus discolor, the rex begonia vine, is a species of flowering plant in the family Vitaceae. It is found in tropical Asia; south-central China, Nepal, India, Bangladesh, Mainland Southeast Asia, Java, the Lesser Sunda Islands, and the Philippines at elevations of 600–2000 meters. It has been introduced to Trinidad and Tobago. A tender evergreen climber of slender habit, it typically reaches 2.5 m (8 ft), but is usually only 30 cm (1 ft) wide.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Cissus_javana%2C_jard%C3%ADn_bot%C3%A1nico_de_Tallinn%2C_Estonia%2C_2012-08-13%2C_DD_01.JPG/330px-Cissus_javana%2C_jard%C3%ADn_bot%C3%A1nico_de_Tallinn%2C_Estonia%2C_2012-08-13%2C_DD_01.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Coconut",
                           "scientificName":  "Cocos nucifera",
                           "family":  "Arecaceae",
                           "description":  "The coconut is a member of the palm family (Arecaceae) and the only living species of the genus Cocos. The term \"coconut\" can denote the whole coconut palm tree or the large hard fruit. Originally native to the Southeast Asia, New Guinea, and the Southwestern Pacific, they are ubiquitous in coastal tropical regions.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Cocos_nucifera_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-187.jpg/330px-Cocos_nucifera_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-187.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Asiatic bitter yam",
                           "scientificName":  "Dioscorea hispida",
                           "family":  "Dioscoreaceae",
                           "description":  "Dioscorea hispida, also known as the Indian three-leaved yam, is a species of yam in the genus Dioscorea, native to South and Southeast Asia. Known to be poisonous when fresh, careful processing is required to render it edible.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Diosc_hispi_090103-5117_rwg.JPG/330px-Diosc_hispi_090103-5117_rwg.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Tacca palmata",
                           "scientificName":  "Tacca palmata",
                           "family":  "Dioscoreaceae",
                           "description":  "Tacca palmata is a plant in the Dioscoreaceae family, native to Borneo, Cambodia, Indonesia, Malaysia, New Guinea, Philippines, Sulawesi, Sumatra, Thailand, and Vietnam.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Tacca_Palmata.jpg/330px-Tacca_Palmata.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bitter ginger",
                           "scientificName":  "Zingiber zerumbet",
                           "family":  "Zingiberaceae",
                           "description":  "Zingiber zerumbet is a species of plant in the ginger family with leafy stems growing to about 1.2 m (4 ft) tall. It originates from Asia, but can be found in many tropical countries. Common names include: awapuhi, bitter ginger, shampoo ginger, lempoyang and pinecone ginger.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Zingiber_zerumbet_03.JPG/330px-Zingiber_zerumbet_03.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Etlingera coccinea",
                           "scientificName":  "Etlingera coccinea",
                           "family":  "Zingiberaceae",
                           "description":  "Etlingera coccinea is a monocotyledonous species of flowering plant in the Zingiberaceae family, which is the ginger family. This plant is known for its strikingly beautiful and vivid red flowers that was first described by Carl Ludwig von Blume, and given its current name by S. Sakai and Hidetoshi Nagamasu. Etlingera coccinea is part of the genus Etlingera and the family Zingiberaceae. No subspecies are listed in the Catalog of Life.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/Etlingera_coccinea_%2813967856126%29.jpg/330px-Etlingera_coccinea_%2813967856126%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Species code: ea",
                           "scientificName":  "Enhalus acoroides",
                           "family":  "Hydrocharitaceae",
                           "description":  "Enhalus is a monotypic genus of marine flowering plants. The sole species is Enhalus acoroides. Enhalus is a large seagrass native to coastal waters of the tropical Indian and Western Pacific Oceans. It is the only species of seagrass that does aerial surface pollination in which the pollen and the styles remain dry. Enhalus is surface pollinated with male flowers that detach from the plant to float on the surface until they reach a female flower where pollination can occur. Enhalus acoroides is considered a slow-growing, \"climax\" species.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Enhalus_acoroides01.jpg/330px-Enhalus_acoroides01.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Centipede tongavine",
                           "scientificName":  "Epipremnum pinnatum",
                           "family":  "Araceae",
                           "description":  "Epipremnum pinnatum is a species of flowering plant in the family Araceae. It has many common names, including centipede tongavine, taro vine, silver vine and dragon-tail plant. In the Philippines, it is known in Tagalog as tibatib.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Wild_Epipremnum_pinnatum_%28tibatib%29_-_Misamis_Oriental%2C_Philippines_04.jpg/330px-Wild_Epipremnum_pinnatum_%28tibatib%29_-_Misamis_Oriental%2C_Philippines_04.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bird\u0027s brandy",
                           "scientificName":  "Lantana camara",
                           "family":  "Verbenaceae",
                           "description":  "Lantana camara is a species of flowering plant in the verbena family (Verbenaceae), native to the tropics of the Americas. It is a very adaptable species, which can inhabit a wide variety of ecosystems; once it has been introduced into a habitat it spreads rapidly; between 45ºN and 45ºS and less than 1,400 metres in altitude.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/LantanaFlowerLeaves.jpg/330px-LantanaFlowerLeaves.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Blue snakeweed, cayenne snakeweed, dark-blue snakeweed, bluetop, blue porterweed, nettle-leaf porterweed, cayenne porterweed, rattail, blue rat\u0027s tail, rough-leaf false vervain, cayenne vervain, nettleleaf vervain, nettleleaf velvetberry, false verbena, joee",
                           "scientificName":  "Stachytarpheta cayennensis",
                           "family":  "Verbenaceae",
                           "description":  "Stachytarpheta cayennensis is a species of flowering plant in the verbena family known by many English language common names, including blue snakeweed, Cayenne snakeweed, dark-blue snakeweed, bluetop, nettle-leaf porterweed, rattail, rough-leaf false vervain, blue rat\u0027s tail, Brazilian tea, Cayenne vervain, false verbena, joee, nettleleaf velvetberry, and Cayenne porterweed. Names in other languages include honagasō (Japanese), gervão-urticante, piche de gato, rabo de zorro (Spanish), herbe à chenille, herbe bleue, queue de rat (French), ōi or ōwī (Hawaiian), sakura or ouchung (Chuukese), and tiāki (Māori). It is native to the Americas, from Mexico south through Central and South America to Argentina, as well as many islands of the Caribbean. It is known in many other parts of the world as an introduced species, including regions in Africa, India, Indonesia, Australia, Florida in the United States, and many Pacific Islands. Its distribution is now considered pantropical. In many places, such as New Caledonia, it has become an invasive species.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Starr_061128-1614_Stachytarpheta_cayennensis.jpg/330px-Starr_061128-1614_Stachytarpheta_cayennensis.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Asiatic mangrove",
                           "scientificName":  "Rhizophora mucronata",
                           "family":  "Rhizophoraceae",
                           "description":  "Rhizophora mucronata is a species of mangrove found on coasts and river banks in East Africa and the Indo-Pacific region.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Rhizophora_mucronata_Propagules.jpg/330px-Rhizophora_mucronata_Propagules.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Armstrong\u0027s weed",
                           "scientificName":  "Chromolaena odorata",
                           "family":  "Asteraceae",
                           "description":  "Chromolaena odorata is also known as jack in the bush. It is a tropical and subtropical species of flowering shrub in the family Asteraceae. It is native to the Americas, from Florida and Texas in the United States south through Mexico and the Caribbean to South America. It has been introduced to tropical Asia, West Africa, and parts of Australia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/Chromolaena_odorata_by_Ashasathees.jpg/330px-Chromolaena_odorata_by_Ashasathees.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Crown milkweed",
                           "scientificName":  "Calotropis gigantea",
                           "family":  "Apocynaceae",
                           "description":  "Calotropis gigantea, the crown flower, is a species of Calotropis native to India, Cambodia, Vietnam, Bangladesh, Indonesia, Malaysia, Philippines, Thailand, Sri Lanka, China, Pakistan, and Nepal.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Calotropis_gigantea.jpg/330px-Calotropis_gigantea.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Ageratum, billy goat weed, blue ageratum, blue flowered groundsel, blue top, goat weed, mother brinkly, tropic ateratum, tropical whiteweed, white weed, winter weed",
                           "scientificName":  "Ageratum conyzoides",
                           "family":  "Asteraceae",
                           "description":  "Ageratum conyzoides is native to Tropical America, especially Brazil, and is an invasive weed in many other regions. It is an herb that is 0.5–1 m. high, with ovate leaves 2–6 cm long, and flowers are white to mauve.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ageratum_conyzoides_1.jpg/330px-Ageratum_conyzoides_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Britton\u0027s wild petunia",
                           "scientificName":  "Ruellia simplex",
                           "family":  "Acanthaceae",
                           "description":  "Ruellia simplex, the Mexican petunia, Mexican bluebell, Britton\u0027s wild petunia, or Purple showers, is a species of flowering plant in the family Acanthaceae that is native to Mexico, the Caribbean, and South America. It has become a widespread invasive plant in Florida, where it was likely introduced as an ornamental before 1933, as well as in the eastern Mediterranean, South Asia and other parts of the Eastern Hemisphere.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Ruellia_Simplex_2024.jpg/330px-Ruellia_Simplex_2024.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Pyrrosia stigmosa",
                           "scientificName":  "Pyrrosia stigmosa",
                           "family":  "Polypodiaceae",
                           "description":  "Pyrrosia stigmosa is an epiphytic fern in the family Polypodiaceae. It is native to China, Tibet, Indochina, Peninsular Malaysia, Sumatra, the Lesser Sunda Islands, Sulawesi, and New Guinea",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Pyrrosia_stigmosa_TNUK.jpg/330px-Pyrrosia_stigmosa_TNUK.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dragon-scale fern",
                           "scientificName":  "Pyrrosia piloselloides",
                           "family":  "Polypodiaceae",
                           "description":  "Pyrrosia piloselloides, also known as the Dragon-scale fern, is a fern first published in 1974. Native to a wide range from Southwest India to Japan and Papuasia, it is an epiphytic fern that primarily grows in wet tropical biomes. The species is characterized by its dimorphic fronds and rhizomes covered in scales. It has distinct star-like hairs that cover its fronds.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Pyrrosia_piloselloides_2.jpg/330px-Pyrrosia_piloselloides_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "African coromandel",
                           "scientificName":  "Asystasia intrusa",
                           "family":  "Acanthaceae",
                           "description":  "Asystasia intrusa, also known as African coromandel, is a species of flowering plant in the family Acanthaceae, first described in 1775 by Forsskal. It is a scrambling annual or subshrub that grows mainly in seasonally dry tropical regions. The species is native to large parts of Tropical and Southern Africa, the Arabian Peninsula, Madagascar, and nearby islands. It has also been introduced to parts of Asia and the Americas, including China, Taiwan, Costa Rica, and Venezuela.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Asystasia_intrusa_-_Gannu03_-_345967920.jpeg/330px-Asystasia_intrusa_-_Gannu03_-_345967920.jpeg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Tanjung Puting National Park",
        "location":  "Borneo, Indonesia",
        "description":  "Tanjung Puting National Park is a national park in Indonesia located along the Sekonyer River in the southeast part of West Kotawaringin Regency in the Indonesian province of Central Kalimantan. The nearest main town is the capital of the Regency, Pangkalan Bun. The park is famous for its orangutan conservation.",
        "plants":  [
                       {
                           "name":  "Rhizophora apiculata",
                           "scientificName":  "Rhizophora apiculata",
                           "family":  "Rhizophoraceae",
                           "description":  "The tall-stilt mangrove is a species of flowering plant distributed throughout Southeast Asia and the western Pacific islands.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Tall-stilt_mangrove_%28Rhizophora_apiculata%29_flower.jpg/330px-Tall-stilt_mangrove_%28Rhizophora_apiculata%29_flower.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Flask-shaped pitcher plant",
                           "scientificName":  "Nepenthes ampullaria",
                           "family":  "Nepenthaceae",
                           "description":  "Nepenthes ampullaria is a very distinctive and widespread species of tropical pitcher plant, present in Borneo, the Maluku Islands, New Guinea, Peninsular Malaysia, Singapore, Sumatra, and Thailand.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Nep_amp_295.jpg/330px-Nep_amp_295.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Common swamp pitcher-plant",
                           "scientificName":  "Nepenthes mirabilis",
                           "family":  "Nepenthaceae",
                           "description":  "Nepenthes mirabilis is a species of carnivorous plant in the family Nepenthaceae. It is sometimes referred to by the common names common swamp pitcher-plant and tropical pitcher plant.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Apes_abroad_-_Jug_Plant_%28by-sa%29.jpg/330px-Apes_abroad_-_Jug_Plant_%28by-sa%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Reinwardt\u0027s pitcher-plant",
                           "scientificName":  "Nepenthes reinwardtiana",
                           "family":  "Nepenthaceae",
                           "description":  "Nepenthes reinwardtiana is a tropical pitcher plant native to Borneo and Sumatra and to a number of smaller surrounding islands including Bangka, Natuna, Nias, and Siberut. Although some sources have included Peninsular Malaysia and Singapore within the range of this species, these records appear to be erroneous.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Nepreinwardtiana.jpg/330px-Nepreinwardtiana.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mangrove palm",
                           "scientificName":  "Nypa fruticans",
                           "family":  "Arecaceae",
                           "description":  "Nypa fruticans, commonly known as the nipa palm or mangrove palm, is a species of palm native to the coastlines and estuarine habitats of the Indian and Pacific Oceans. It is the only palm considered adapted to the mangrove biome. The genus Nypa and the subfamily Nypoideae are monotypic taxa because this species is their only member.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Nipa_palms.jpg/330px-Nipa_palms.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Slender pitcher-plant",
                           "scientificName":  "Nepenthes gracilis",
                           "family":  "Nepenthaceae",
                           "description":  "Nepenthes gracilis, or the slender pitcher-plant, is a common lowland pitcher plant that is widespread in the Sunda region. It has been recorded from Borneo, Cambodia, Peninsular Malaysia, Singapore, Sulawesi, Sumatra, and Thailand. The species has a wide altitudinal distribution of 0 to 1,100 meters above sea level, although most populations are found below 100 meters and plants are rare above 1,000 meters. Despite being a widespread plant, natural hybrids between N. gracilis and other species are quite rare.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/N._gracilis1.jpg/330px-N._gracilis1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Eurycoma longifolia",
                           "scientificName":  "Eurycoma longifolia",
                           "family":  "Simaroubaceae",
                           "description":  "Eurycoma longifolia is a flowering plant in the family Simaroubaceae. It is native to Mainland South Asia and Indonesia, but has also been found in the Philippines. The plant is a medium-sized slender shrub that can reach 10 m (33 ft) in height, and is often unbranched.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Singapore_Science_Centre_17%2C_Jul_06.JPG/330px-Singapore_Science_Centre_17%2C_Jul_06.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Water-hyacinth",
                           "scientificName":  "Pontederia crassipes",
                           "family":  "Pontederiaceae",
                           "description":  "Pontederia crassipes, commonly known as common water hyacinth, is an aquatic plant native to South America, naturalized throughout the world, and often invasive outside its native range. It is the sole species of the subgenus Oshunae within the genus Pontederia. Anecdotally, it is known as the \"terror of Bengal\" due to its invasive growth tendencies.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Eichhornia_crassipes_C.jpg/330px-Eichhornia_crassipes_C.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Elkhorn fern",
                           "scientificName":  "Platycerium coronarium",
                           "family":  "Polypodiaceae",
                           "description":  "Platycerium coronarium is an epiphytic species of staghorn fern in the genus Platycerium. It is found in maritime Southeast Asia and Indochina. and throughout the East Indies. It produces two kinds of leaves: Foliage leaves which are broad and upright in habit, and spore bearing leaves which are narrow, pendulous, dichotomously lobed and up to fifteen feet in length.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Staghorn_Fern_%28Platycerium_coronarium%29_%288752670563%29.jpg/330px-Staghorn_Fern_%28Platycerium_coronarium%29_%288752670563%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Amydrium medium",
                           "scientificName":  "Amydrium medium",
                           "family":  "Araceae",
                           "description":  "Amydrium medium is an epiphytic/hemiepiphytic, vining flowering plant in the arum (aroid) family, Araceae, that is native to Southeast Asia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Amydrium_noble_mediana.jpg/330px-Amydrium_noble_mediana.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Ceylon hill-cherry",
                           "scientificName":  "Rhodomyrtus tomentosa",
                           "family":  "Myrtaceae",
                           "description":  "Rhodomyrtus tomentosa also known as rose myrtle, is a flowering plant in the family Myrtaceae, native to southern and southeastern Asia, from India, east to southern China, Hong Kong, Taiwan and the Philippines, and south to Malaysia and Sulawesi. It grows in coasts, natural forest, riparian zones, wetlands, moist and wet forests, bog margins, from sea level up to 2400 m elevation.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Rhodomyrtus_tomentosa_HK.JPG/330px-Rhodomyrtus_tomentosa_HK.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Shrubby dillenia",
                           "scientificName":  "Dillenia suffruticosa",
                           "family":  "Dilleniaceae",
                           "description":  "Dillenia suffruticosa, also known as simpoh air, simpor, or CB leaf, is a species of Dillenia found in tropical South East Asia in secondary forest and swampy ground. It is a highly invasive weed in Sri Lanka.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Dil_suffrut_100524-1817_sap.jpg/330px-Dil_suffrut_100524-1817_sap.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Old world climbing fern",
                           "scientificName":  "Lygodium microphyllum",
                           "family":  "Lygodiaceae",
                           "description":  "Lygodium microphyllum is a climbing fern originating in tropical Africa, Southeast Asia, Melanesia and Australia. It is an invasive weed in Florida where it invades open forest and wetland areas. The type specimen was collected in the vicinity of Nabúa, on the island of Luzon in the Philippines by Luis Née.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/ARS_Lygodium_microphyllum_foliage.jpg/330px-ARS_Lygodium_microphyllum_foliage.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dumb cane",
                           "scientificName":  "Dieffenbachia seguine",
                           "family":  "Araceae",
                           "description":  "Dieffenbachia seguine, widely known as dumbcane, as well as leopard lily or tuftroot, is a species of Dieffenbachia, a flowering aroid plant of the family Araceae. It is native to the neotropical realm of the Americas, from extreme southern Mexico and Belize and much of Central America, as well as the northern half of South America. It is found on many Caribbean islands and territories, including Cuba, Grand Bahama, Grenada, Guadeloupe, Hispaniola, Îles des Saintes, Jamaica, Martinique, Puerto Rico, Saba, Saint Kitts and Trinidad and Tobago. D. seguine is also found on the Galápagos islands of Santa Cruz and San Cristóbal, where it was likely introduced by humans.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Starr_061212-2331_Dieffenbachia_seguine.jpg/330px-Starr_061212-2331_Dieffenbachia_seguine.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Climbing swamp fern",
                           "scientificName":  "Stenochlaena palustris",
                           "family":  "Blechnaceae",
                           "description":  "Stenochlaena palustris is an edible medicinal fern species. In the folk medicines of India and Malaysia, the leaves of this fern are used as remedies for fever, skin diseases, ulcers, and stomachache.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Stenoc_palus_100625-5191_mms.JPG/330px-Stenoc_palus_100625-5191_mms.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Hay rake fern",
                           "scientificName":  "Dicranopteris linearis",
                           "family":  "Gleicheniaceae",
                           "description":  "Dicranopteris linearis is a common species of fern known by many common names, including Old World forked fern, uluhe (Hawaiian), and dilim (Filipino). It is one of the most widely distributed ferns of the wet Old World tropics and adjacent regions, including Polynesia and the Pacific. In parts of the New World tropics its niche is filled by its relative, Dicranopteris pectinatus.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Starr_070405-6757_Dicranopteris_linearis.jpg/330px-Starr_070405-6757_Dicranopteris_linearis.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Kamraj",
                           "scientificName":  "Helminthostachys zeylanica",
                           "family":  "Ophioglossaceae",
                           "description":  "Helminthostachys zeylanica is a terrestrial, herbaceous fern of southeastern Asia and Australia, commonly known as kamraj and tunjuk-langit. The species is like the other members of its family, it has clusters of sporangia on stems of fertile, spike-like fronds.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Helminthostachys_zeylanica.jpg/330px-Helminthostachys_zeylanica.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Ceylon citronella",
                           "scientificName":  "Cymbopogon nardus",
                           "family":  "Poaceae",
                           "description":  "Cymbopogon nardus, common name citronella grass, is a species of perennial aromatic plant from the family Poaceae, originating in tropical Asia. C. nardus cannot be eaten because of its unpalatable nature and is an invasive species that renders pastureland useless, since cattle will starve even in its abundance.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Cymbopogon_nardus_%28DITSL%29.JPG/330px-Cymbopogon_nardus_%28DITSL%29.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sumatran scleria",
                           "scientificName":  "Scleria sumatrensis",
                           "family":  "Cyperaceae",
                           "description":  "Scleria sumatrensis, commonly known as nutrush and Sumatran scleria, is a plant species in the sedge family. It is native to temperate and tropical Asia, where it is usually found growing in wetlands, and is considered a noxious weed on the island of Borneo. It has been used in traditional medicine against gonorrhea.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Scleria_sumat_150917-0110_srl.JPG/330px-Scleria_sumat_150917-0110_srl.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Eleiodoxa conferta",
                           "scientificName":  "Eleiodoxa conferta",
                           "family":  "Arecaceae",
                           "description":  "Eleiodoxa is a monotypic genus of flowering plant in the palm family found in Southeast Asia. The only species, Eleiodoxa conferta, is a dioecious, swamp-dwelling plant, commonly called by Malay as asam kelubi or asam paya. While five species names have been published, the other four are usually recognized as synonyms of the lectotype E. conferta. The genus is named from two Greek words meaning \"water\" and \"glory\" and the species name is Latin for \"congested\", an allusion to the flower spike.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Eleiodoxa_conferta_98855897.jpg/330px-Eleiodoxa_conferta_98855897.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Bukit Barisan Selatan National Park",
        "location":  "Sumatra, Indonesia",
        "description":  "Bukit Barisan Selatan National Park is a national park in Sumatra, Indonesia. The park located along the Bukit Barisan mountain range, has a total area of 3,568 km2, and spans parts of three provinces: Lampung, Bengkulu, and South Sumatra. Together with Gunung Leuser National Park and Kerinci Seblat National Park, it forms a World Heritage Site - the Tropical Rainforest Heritage of Sumatra.",
        "plants":  [
                       {
                           "name":  "Arnold\u0027s rafflesia",
                           "scientificName":  "Rafflesia arnoldi",
                           "family":  "Rafflesiaceae",
                           "description":  "Rafflesia arnoldii is a species of flowering plant in the parasitic genus Rafflesia within the family Rafflesiaceae. It is native to the rainforests of Sumatra and Borneo.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Rafflesia_arnoldii%2C_Sumatra.jpg/330px-Rafflesia_arnoldii%2C_Sumatra.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Corpse flower",
                           "scientificName":  "Amorphophallus titanum",
                           "family":  "Araceae",
                           "description":  "Amorphophallus titanum, the titan arum, is a flowering plant in the family Araceae. It has a large unbranched inflorescence, a tall single leaf branched like a tree, and a heavy tuber which enables the plant to produce the inflorescence. A. titanum is endemic to rainforests on the Indonesian island of Sumatra.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Amorphophallus_titanum_%28corpse_flower%29_-_2.jpg/330px-Amorphophallus_titanum_%28corpse_flower%29_-_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Damar",
                           "scientificName":  "Anthoshorea javanica",
                           "family":  "Dipterocarpaceae",
                           "description":  "Anthoshorea javanica is a species of flowering plant in the family Dipterocarpaceae. It is a tree native to southern Sumatra and Java in Indonesia. It is one of several dipterocarp species commonly known as white meranti.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Dipterocarpaceae_in_Caringin.jpg/330px-Dipterocarpaceae_in_Caringin.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Corpse flower",
                           "scientificName":  "Amorphophallus gigas",
                           "family":  "Araceae",
                           "description":  "Amorphophallus gigas is a plant in the arum family Araceae, native to Sumatra. It is also known as Amorphophallus brooksii. It resembles its near relatives Amorphophallus titanum and Amorphophallus decus-silvae in having a very large spadix surrounded by a very large spathe. In these species the inflorescence can be up to 3.4 m (11 ft) in height, has the smell of rotting flesh, and is fly pollinated. According to Bown, the record specimen was 4.36 m (14.3 ft) in height, of which 1.5 m was the spadix. The tuber, a corm, is second in size only to A. titanum at up to 70 kg in weight.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Bunga_Amorphophallus_Gigas.jpg/330px-Bunga_Amorphophallus_Gigas.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Baccaurea lanceolata",
                           "scientificName":  "Baccaurea lanceolata",
                           "family":  "Phyllanthaceae",
                           "description":  "Baccaurea lanceolata is a species of plant in the family Phyllanthaceae. It is found in Malaysia, Indonesia and Thailand. It grows in lowland rainforest, at an altitude between sea level and 1,300 metres (4,300 ft).",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Baccaurea_lanceolata_-_Flickr_-_Dick_Culbert.jpg/330px-Baccaurea_lanceolata_-_Flickr_-_Dick_Culbert.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mitrephora polypyrena",
                           "scientificName":  "Mitrephora polypyrena",
                           "family":  "Annonaceae",
                           "description":  "Mitrephora polypyrena is a species of flowering plant in the family Annonaceae. It is a tree native to Java, Bali, and Myanmar. Carl Ludwig Blume, the German botanist who first formally described the species using the basionym Uvaria polypyrena, named it after the many stones or seeds in its fruit.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Uvaria_polypyrena.jpg/330px-Uvaria_polypyrena.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Shidam tree",
                           "scientificName":  "Tetrameles nudiflora",
                           "family":  "Tetramelaceae",
                           "description":  "Tetrameles is a genus of flowering plants in the family Tetramelaceae with one species, Tetrameles nudiflora. It grows as a large deciduous tree and is found across southern Asia from India through southeast Asia, Malesia, and into northern Australia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Taprohmroots01.JPG/330px-Taprohmroots01.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Sackingtree",
                           "scientificName":  "Antiaris toxicaria",
                           "family":  "Moraceae",
                           "description":  "Antiaris is a genus in the mulberry and fig family Moraceae. It is a monotypic genus, containing only one species, Antiaris toxicaria. The genus was at one time considered to consist of several species, but is now regarded as just one variable species which can be further divided into five subspecies. One significant difference within the species is that the size of the fruit decreases as one travels from Africa to Polynesia. Antiaris has a remarkably wide distribution in tropical regions, occurring in Australia, tropical Asia, tropical Africa, Indonesia, the Philippines, Tonga, and various other tropical islands. Its seeds are spread by various birds and bats, and it is not clear how many of the populations are essentially invasive. The species is of interest as a source of wood, bark cloth, and pharmacological or toxic substances.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Antiaris_toxicaria_GS311.png/330px-Antiaris_toxicaria_GS311.png?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Alangium javanicum",
                           "scientificName":  "Alangium javanicum",
                           "family":  "Cornaceae",
                           "description":  "Alangium javanicum is a species of plant in the Cornaceae family. It is found in Brunei, Indonesia, Malaysia, Singapore, and the Philippines.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Alangium_javanicum_v._meyeri_%28A_meyeri%2C_IT%29_US127563_%288046012870%29.jpg/330px-Alangium_javanicum_v._meyeri_%28A_meyeri%2C_IT%29_US127563_%288046012870%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Mersawa",
                           "scientificName":  "Anisoptera costata",
                           "family":  "Dipterocarpaceae",
                           "description":  "Anisoptera costata is an endangered species of plant in the family Dipterocarpaceae. The specific epithet costata means \"ribbed\", referring to the prominent venation of the leaf blade. A huge emergent tree up to 65 m high, it is found in evergreen and semi-evergreen lowland tropical seasonal forests of Indo-Burma and in mixed dipterocarp forests of Malesia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c3/Anisoptera_costata_from_Thailand.jpg/330px-Anisoptera_costata_from_Thailand.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bamboo orchid",
                           "scientificName":  "Arundina graminifolia",
                           "family":  "Orchidaceae",
                           "description":  "Arundina graminifolia, also called bamboo orchid, is a species of orchid and the first sole accepted species of the genus Arundina, followed by A. caespitosa discovered in 2007. This tropical Asiatic genus extends from Myanmar, India, Sri Lanka, Nepal, Thailand, Vietnam, the Ryukyu Islands, Malaysia, Singapore, China to Indonesia, the Philippines and New Guinea. It has become naturalized in Réunion, Fiji, French Polynesia, Micronesia, the West Indies, Costa Rica, Panama, Belize, and Hawaii. There are medicinal benefits to utilizing components of Arundina graminifolia, including soothing, anti-inflammatory, anti-bacterial and anti-pain properties; frequently used in Chinese medicine.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Arundina_graminifolia_on_Kadavoor.jpg/330px-Arundina_graminifolia_on_Kadavoor.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Philippine ground orchid",
                           "scientificName":  "Spathoglottis plicata",
                           "family":  "Orchidaceae",
                           "description":  "Spathoglottis plicata, commonly known as the Philippine ground orchid, or large purple orchid is an evergreen, terrestrial plant with crowded pseudobulbs, three or four large, pleated leaves and up to forty resupinate, pink to purple flowers. It is found from tropical and subtropical Asia to Australia and the western Pacific including Tonga and Samoa.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/FatuIva_OrchidaceaeSpathoglottisPlicata_20061111.JPG/330px-FatuIva_OrchidaceaeSpathoglottisPlicata_20061111.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Giant orchid",
                           "scientificName":  "Grammatophyllum speciosum",
                           "family":  "Orchidaceae",
                           "description":  "Grammatophyllum speciosum, also called giant orchid, tiger orchid, sugar cane orchid or queen of the orchids, is a species of orchid native to Laos, Myanmar, Thailand, Vietnam, Borneo, Indonesia and Malaysia. It has also been recorded in the Philippines, New Guinea and the Solomon Islands.",
                           "imageUrl":  "",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bulbophyllum lepidum",
                           "scientificName":  "Bulbophyllum lepidum",
                           "family":  "Orchidaceae",
                           "description":  "Bulbophyllum lepidum, is a species of orchid, in the subfamily Epidendroideae and the genus Bulbophyllum, with the common name: Venus\u0027 fan bulbophyllum.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/72/Bulbophyllum_flabellum-veneris_-_Flickr_004.jpg/330px-Bulbophyllum_flabellum-veneris_-_Flickr_004.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Amorphophallus decus-silvae",
                           "scientificName":  "Amorphophallus decus-silvae",
                           "family":  "Araceae",
                           "description":  "Amorphophallus decus-silvae, known as the West-Java giant amorphophallus, is a flowering plant in the family Araceae. It is native to West Java and was first described by Dutch botanist Cornelis Andries Backer in 1863.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/20211023_Hortus_Botanicus_-_Amorphophallus_decus-silvae_v1.jpg/330px-20211023_Hortus_Botanicus_-_Amorphophallus_decus-silvae_v1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Satin pothos",
                           "scientificName":  "Scindapsus pictus",
                           "family":  "Araceae",
                           "description":  "Scindapsus pictus, commonly called satin pothos, silver pothos, or silver vine, is a species of flowering plant in the aroid or arum family, Araceae, native to Bangladesh, Borneo, India, Java, Peninsular Malaysia, the Philippines, Sulawesi, Sumatra, Taiwan and Thailand. The Latin specific epithet pictus means \"painted\", referring to the variegation on the leaves.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Scindapsus_pictus_01.jpg/330px-Scindapsus_pictus_01.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Barrelier\u0027s woodsorrel",
                           "scientificName":  "Oxalis barrelieri",
                           "family":  "Oxalidaceae",
                           "description":  "Oxalis barrelieri, the Barrelier\u0027s woodsorrel, or lavender sorrel, also commonly called in French trèfle, oseille-marron, or oseille-savane, is a plant from the genus Oxalis.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Oxalis_barrelieri_-_Calincing_tanah_-_Lengkongwetan_2020_4.jpg/330px-Oxalis_barrelieri_-_Calincing_tanah_-_Lengkongwetan_2020_4.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Arabian coffee",
                           "scientificName":  "Coffea arabica",
                           "family":  "Rubiaceae",
                           "description":  "Coffea arabica, also known as the Arabica coffee, is a species of flowering plant in the coffee and madder family Rubiaceae. It is believed to be the first species of coffee to have been cultivated and is the dominant cultivar, representing about 60% of global production. Coffee produced from the less acidic, more bitter, and more highly caffeinated robusta bean makes up most of the remaining coffee production. The natural populations of Coffea arabica are restricted to the forests of South Ethiopia, South Sudan, and Yemen.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Coffee_Flowers.JPG/330px-Coffee_Flowers.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Congo coffeetree",
                           "scientificName":  "Coffea canephora",
                           "family":  "Rubiaceae",
                           "description":  "Coffea canephora is a species of coffee plant that has its origins in central and western sub-Saharan Africa. It is a species of flowering plant in the family Rubiaceae. Though widely known as Coffea robusta, the plant is scientifically identified as Coffea canephora, which has two main varieties, robusta and nganda.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/da/Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg/330px-Ripe_Seeds_Coffee_Robusta_Coorg_Karnataka_India_Feb24_D72_25688.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Asian pigeonwings",
                           "scientificName":  "Clitoria ternatea",
                           "family":  "Fabaceae",
                           "description":  "Clitoria ternatea, commonly known as Shankhupushpam , Asian pigeonwings, bluebellvine, blue pea, butterfly pea, cordofan pea, or Darwin pea, is a plant in the family Fabaceae. It is named after the Indonesian island of Ternate. In Indian Ayurveda it is commonly known by the name aparajita.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Asian_pigeonwings_in_Bhopal_04.jpg/330px-Asian_pigeonwings_in_Bhopal_04.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    },
    {
        "name":  "Gunung Gede Pangrango National Park",
        "location":  "Java, Indonesia",
        "description":  "Mount Gede Pangrango National Park is a national park in West Java, Indonesia. The park is centred on two volcanoes—Mount Gede and Mount Pangrango—and is 150 km² in area.",
        "plants":  [
                       {
                           "name":  "Madamfate",
                           "scientificName":  "Hippobroma longiflora",
                           "family":  "Campanulaceae",
                           "description":  "Hippobroma longiflora, also called Star of Bethlehem or madamfate, is a flowering plant in the family Campanulaceae. It is the only species in the genus Hippobroma. It is endemic to Jamaica in the West Indies, but has become naturalised across the American tropics, Madagascar, southern and southeastern Asia, and Oceania.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Hippobroma_longiflora%2C_Portland_Parish%2C_Jamaica_1.jpg/330px-Hippobroma_longiflora%2C_Portland_Parish%2C_Jamaica_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Action plant",
                           "scientificName":  "Mimosa pudica",
                           "family":  "Fabaceae",
                           "description":  "Mimosa pudica is a creeping annual or perennial flowering plant of the pea/legume family Fabaceae. It is often grown for its curiosity value: the sensitive compound leaves quickly fold inward and droop when touched or shaken and re-open a few minutes later. For this reason, this species is commonly cited as an example of rapid plant movement. Like a number of other plant species, it undergoes changes in leaf orientation termed \"sleep\" or nyctinastic movement. The foliage closes during darkness and reopens in light. This was first studied by French scientist Jean-Jacques d\u0027Ortous. In the UK it has gained the Royal Horticultural Society\u0027s Award of Garden Merit.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Mimosa_pudica_in_September_month.jpg/330px-Mimosa_pudica_in_September_month.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Ageratum, billy goat weed, blue ageratum, blue flowered groundsel, blue top, goat weed, mother brinkly, tropic ateratum, tropical whiteweed, white weed, winter weed",
                           "scientificName":  "Ageratum conyzoides",
                           "family":  "Asteraceae",
                           "description":  "Ageratum conyzoides is native to Tropical America, especially Brazil, and is an invasive weed in many other regions. It is an herb that is 0.5–1 m. high, with ovate leaves 2–6 cm long, and flowers are white to mauve.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Ageratum_conyzoides_1.jpg/330px-Ageratum_conyzoides_1.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Manihot esculenta",
                           "scientificName":  "Manihot esculenta",
                           "family":  "Euphorbiaceae",
                           "description":  "Manihot esculenta, commonly called cassava, manioc, or yuca, is a woody shrub of the spurge family, Euphorbiaceae, native to South America, from Brazil, Paraguay and parts of the Andes. Although a perennial plant, cassava is extensively cultivated in tropical and subtropical regions as an annual crop for its edible starchy tuberous root. Cassava is predominantly consumed in boiled form, but substantial quantities are processed to extract cassava starch, called tapioca, which is used for food, animal feed, and industrial purposes. The Brazilian farofa, and the related garri of West Africa, is an edible coarse flour obtained by grating cassava roots, pressing moisture off the obtained grated pulp, and finally drying and roasting it.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Manihot_esculenta_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-090.jpg/330px-Manihot_esculenta_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-090.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "American carpet grass",
                           "scientificName":  "Axonopus compressus",
                           "family":  "Poaceae",
                           "description":  "Axonopus compressus is a species of grass. It is often used as a permanent pasture, groundcover, and turf in moist, low fertility soils, particularly in shaded situations. It is generally too low-growing to be useful in cut-and-carry systems or for fodder conservation.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Starr_040812-0041_Axonopus_compressus.jpg/330px-Starr_040812-0041_Axonopus_compressus.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Angel wings",
                           "scientificName":  "Caladium bicolor",
                           "family":  "Araceae",
                           "description":  "Caladium bicolor, called Heart of Jesus, is a species in the genus Caladium from Latin America. It is grown as a houseplant for its large, heart or lance-shaped leaves with striking green, white, pink, and red blotching. Hundreds of cultivars are available. It can be planted outside in USDA Hardiness Zone 10 as an ornamental. It is a problematic invasive species in Trinidad and Tobago, Guam, Micronesia, Palau, Hawaii and the Philippines, and naturalized populations can be found in most of the rest of the world\u0027s tropics, including Africa, the Indian subcontinent, southeast Asia and Malesia.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Caladium_bicolor_2.jpg/330px-Caladium_bicolor_2.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Asian pigeonwings",
                           "scientificName":  "Clitoria ternatea",
                           "family":  "Fabaceae",
                           "description":  "Clitoria ternatea, commonly known as Shankhupushpam , Asian pigeonwings, bluebellvine, blue pea, butterfly pea, cordofan pea, or Darwin pea, is a plant in the family Fabaceae. It is named after the Indonesian island of Ternate. In Indian Ayurveda it is commonly known by the name aparajita.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Asian_pigeonwings_in_Bhopal_04.jpg/330px-Asian_pigeonwings_in_Bhopal_04.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Impatiens platypetala",
                           "scientificName":  "Impatiens platypetala",
                           "family":  "Balsaminaceae",
                           "description":  "Impatiens platypetala is variable species of perennial Impatiens discovered on the island of Java and widespread throughout Indonesia. It reaches 1 m (3.3 ft) high, with bright orange flowers that have a white eye in the center. The ovate to lanceolate-ovate leaves are 5 to 12 cm long. It produces the anthocyanin aurantinidin.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/07/Impatiens_platypetala-flower-yercaud-salem-India.JPG/330px-Impatiens_platypetala-flower-yercaud-salem-India.JPG?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Indian-rhododendron",
                           "scientificName":  "Melastoma malabathricum",
                           "family":  "Melastomataceae",
                           "description":  "Melastoma malabathricum, known also as Malabar melastome, Indian rhododendron, Singapore rhododendron, planter\u0027s rhododendron and senduduk, is a flowering plant in the family Melastomataceae native to Seychelles, tropical and subtropical Asia to Australia and western Pacific islands. Despite its common names, it does not have any connection to actual rhododendrons, and belongs to the Rosids clade as opposed to the Asterids clade. This plant is usually found at elevations between 100 m and 2,800 m in grassland and sparse forest habitats. It has been used as a medicinal plant in certain parts of the world, but has been declared a noxious weed in the United States. M. malabathricum is a known hyperaccumulator of aluminium, and as such can be used for phytoremediation.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Melastoma_malabathricum_blossom.jpg/330px-Melastoma_malabathricum_blossom.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bay biscayne creeping-oxeye",
                           "scientificName":  "Sphagneticola trilobata",
                           "family":  "Asteraceae",
                           "description":  "Sphagneticola trilobata, commonly known as the Bay Biscayne creeping-oxeye, marigold Singapore daisy, creeping-oxeye, trailing daisy, and wedelia, is a plant in the tribe Heliantheae of the family Asteraceae. It is native to Mexico, Central America, and the Caribbean, but now grows throughout the Neotropics. It is widely cultivated as an ornamental groundcover.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Wedelia.jpg/330px-Wedelia.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cinderella weed",
                           "scientificName":  "Synedrella nodiflora",
                           "family":  "Asteraceae",
                           "description":  "Synedrella is a genus of flowering plants in the family Asteraceae.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Synedrella_nodiflora.jpg/330px-Synedrella_nodiflora.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Busy lizzie",
                           "scientificName":  "Impatiens walleriana",
                           "family":  "Balsaminaceae",
                           "description":  "Impatiens walleriana, also known as busy Lizzie, balsam, sultana, or simply impatiens, is a species of the genus Impatiens, native to eastern Africa from Kenya to Mozambique. The Latin specific epithet walleriana honours a British missionary, Horace Waller (1833–1896).",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Impatienswalleriana.jpg/330px-Impatienswalleriana.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Baby pepper",
                           "scientificName":  "Rivina humilis",
                           "family":  "Phytolaccaceae",
                           "description":  "Rivina humilis is a species of flowering plant in the family Petiveriaceae. It was formerly placed in the pokeweed family, Phytolaccaceae. It can be found in the southern United States, the Caribbean, Central America, and tropical South America. Common names include dogblood, pigeonberry, rougeplant, baby peppers, bloodberry, and coralito. The specific epithet means \"dwarfish\" or \"lowly\" in Latin, referring to the plant\u0027s short stature.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Rivina_humilis_%28fruit%29.jpg/330px-Rivina_humilis_%28fruit%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "African coromandel",
                           "scientificName":  "Asystasia intrusa",
                           "family":  "Acanthaceae",
                           "description":  "Asystasia intrusa, also known as African coromandel, is a species of flowering plant in the family Acanthaceae, first described in 1775 by Forsskal. It is a scrambling annual or subshrub that grows mainly in seasonally dry tropical regions. The species is native to large parts of Tropical and Southern Africa, the Arabian Peninsula, Madagascar, and nearby islands. It has also been introduced to parts of Asia and the Americas, including China, Taiwan, Costa Rica, and Venezuela.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Asystasia_intrusa_-_Gannu03_-_345967920.jpeg/330px-Asystasia_intrusa_-_Gannu03_-_345967920.jpeg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Coconut",
                           "scientificName":  "Cocos nucifera",
                           "family":  "Arecaceae",
                           "description":  "The coconut is a member of the palm family (Arecaceae) and the only living species of the genus Cocos. The term \"coconut\" can denote the whole coconut palm tree or the large hard fruit. Originally native to the Southeast Asia, New Guinea, and the Southwestern Pacific, they are ubiquitous in coastal tropical regions.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/Cocos_nucifera_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-187.jpg/330px-Cocos_nucifera_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-187.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Bean of india",
                           "scientificName":  "Nelumbo nucifera",
                           "family":  "Nelumbonaceae",
                           "description":  "Nelumbo nucifera, also known as Padma or Kamala, sacred lotus, pink lotus, Indian lotus, or simply lotus, is one of two extant species of aquatic plant in the family Nelumbonaceae. It is sometimes colloquially called water lily, though this more often refers to members of the family Nymphaeaceae. The lotus belongs in the order Proteales.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Sacred_lotus_Nelumbo_nucifera.jpg/330px-Sacred_lotus_Nelumbo_nucifera.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Cuban buttercup",
                           "scientificName":  "Turnera subulata",
                           "family":  "Turneraceae",
                           "description":  "Turnera subulata is a species of flowering subshrub in the passionflower family known by the common names white buttercup, sulphur alder, politician\u0027s flower, dark-eyed turnera, and white alder. Despite its names, it is not related to the buttercups or the alders. It is native to Central and South America, from Panama south to Brazil. It is well known in many other places as an introduced species, such as Malaysia, Indonesia, several other Pacific Islands, the Caribbean, and Florida in the United States.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Turnera_subulata_%282%29.jpg/330px-Turnera_subulata_%282%29.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Koster\u0027s curse",
                           "scientificName":  "Miconia crenata",
                           "family":  "Melastomataceae",
                           "description":  "Miconia crenata, commonly called Koster\u0027s curse, is a species of plant in the family Melastomataceae. It is a perennial shrub native to Central and South America, including the Caribbean, and it has been introduced to tropical parts of the Indian Ocean, Asia, Australia, and the Pacific Ocean. It is regarded as an invasive species in many of these regions.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Starr_030729-0107_Clidemia_hirta.jpg/330px-Starr_030729-0107_Clidemia_hirta.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Dove flower",
                           "scientificName":  "Dendrobium crumenatum",
                           "family":  "Orchidaceae",
                           "description":  "Dendrobium crumenatum, commonly called pigeon orchid, or 木石斛  is an epiphytic orchid in the family Orchidaceae and is native to Asia, Southeast Asia, New Guinea and Christmas Island. It has two rows of leaves along its pseudobulb and relatively large but short-lived, strongly scented white flowers. It usually grows in exposed positions in lowland rainforest and coastal scrub.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Dendrobium_crumenatum.jpg/330px-Dendrobium_crumenatum.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       },
                       {
                           "name":  "Willdenow\u0027s spikemoss",
                           "scientificName":  "Selaginella willdenowii",
                           "family":  "Selaginellaceae",
                           "description":  "Selaginella willdenowii is a species of vascular plant in the Selaginellaceae family. It is a spikemoss known by the common names Willdenow\u0027s spikemoss and peacock fern due to its iridescent blue leaves. Like other Selaginallales, it is fern ally and not a true fern.",
                           "imageUrl":  "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Iridescent_fern.jpg/330px-Iridescent_fern.jpg?utm_source=en.wikipedia.org\u0026utm_campaign=api\u0026utm_content=thumbnail",
                           "imageChecked":  true
                       }
                   ]
    }
];

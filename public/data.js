// Every list runs from the answer most people say to the one almost nobody does.
// A slash separates accepted spellings; the first one is shown.
// Countries: name|continents|capital. E Europe, F Africa, A Asia, N North America, S South America, O Oceania
const COUNTRIES = `United States/usa/us/america/united states of america|N|Washington/washington dc
France|E|Paris
United Kingdom/uk/great britain/britain|E|London
Canada|N|Ottawa
China|A|Beijing
Japan|A|Tokyo
Germany|E|Berlin
Italy|E|Rome
Spain|E|Madrid
Mexico|N|Mexico City
Brazil|S|Brasilia
Australia|O|Canberra
India|A|New Delhi/delhi
Russia|EA|Moscow
Egypt|FA|Cairo
South Africa|F|Pretoria/cape town/bloemfontein
Argentina|S|Buenos Aires
Greece|E|Athens
Ireland|E|Dublin
Nigeria|F|Abuja
Kenya|F|Nairobi
Sweden|E|Stockholm
Portugal|E|Lisbon
Thailand|A|Bangkok
South Korea/korea|A|Seoul
Switzerland|E|Bern
Netherlands/holland|E|Amsterdam
Norway|E|Oslo
Turkey/turkiye|EA|Ankara
New Zealand|O|Wellington
Poland|E|Warsaw
Colombia|S|Bogota
Peru|S|Lima
Chile|S|Santiago
Cuba|N|Havana
Jamaica|N|Kingston
Vietnam|A|Hanoi
Ukraine|E|Kyiv/kiev
Israel|A|Jerusalem
Iran|A|Tehran
Iraq|A|Baghdad
Pakistan|A|Islamabad
Afghanistan|A|Kabul
Belgium|E|Brussels
Austria|E|Vienna
Denmark|E|Copenhagen
Finland|E|Helsinki
Iceland|E|Reykjavik
Morocco|F|Rabat
Ethiopia|F|Addis Ababa
Ghana|F|Accra
Saudi Arabia|A|Riyadh
Indonesia|A|Jakarta
Philippines|A|Manila
North Korea|A|Pyongyang
Venezuela|S|Caracas
Croatia|E|Zagreb
Hungary|E|Budapest
Romania|E|Bucharest
Czechia/czech republic|E|Prague
Madagascar|F|Antananarivo
Zimbabwe|F|Harare
Uganda|F|Kampala
Algeria|F|Algiers
Libya|F|Tripoli
Tunisia|F|Tunis
Somalia|F|Mogadishu
Sudan|F|Khartoum
Singapore|A|Singapore
Malaysia|A|Kuala Lumpur
Bangladesh|A|Dhaka
Nepal|A|Kathmandu
Syria|A|Damascus
United Arab Emirates/uae|A|Abu Dhabi
Qatar|A|Doha
Costa Rica|N|San Jose
Panama|N|Panama City
Haiti|N|Port-au-Prince
Dominican Republic|N|Santo Domingo
Bahamas|N|Nassau
Ecuador|S|Quito
Bolivia|S|Sucre/la paz
Uruguay|S|Montevideo
Paraguay|S|Asuncion
Fiji|O|Suva
Papua New Guinea|O|Port Moresby
Serbia|E|Belgrade
Bulgaria|E|Sofia
Slovakia|E|Bratislava
Slovenia|E|Ljubljana
Lithuania|E|Vilnius
Latvia|E|Riga
Estonia|E|Tallinn
Albania|E|Tirana
Belarus|E|Minsk
Luxembourg|E|Luxembourg/luxembourg city
Monaco|E|Monaco
Vatican City/vatican/holy see|E|Vatican City
Cameroon|F|Yaounde
Senegal|F|Dakar
Tanzania|F|Dodoma
Zambia|F|Lusaka
Angola|F|Luanda
Mozambique|F|Maputo
Namibia|F|Windhoek
Botswana|F|Gaborone
Rwanda|F|Kigali
Mali|F|Bamako
Niger|F|Niamey
Chad|F|N'Djamena
Democratic Republic of the Congo/drc/dr congo/congo kinshasa|F|Kinshasa
Ivory Coast/cote d'ivoire|F|Yamoussoukro
Lebanon|A|Beirut
Jordan|A|Amman
Kuwait|A|Kuwait City
Yemen|A|Sana'a
Sri Lanka|A|Sri Jayawardenepura Kotte/colombo/kotte
Mongolia|A|Ulaanbaatar/ulan bator
Kazakhstan|AE|Astana
Myanmar/burma|A|Naypyidaw
Cambodia|A|Phnom Penh
Laos|A|Vientiane
Taiwan|A|Taipei
Palestine|A|Ramallah/east jerusalem
Guatemala|N|Guatemala City
Honduras|N|Tegucigalpa
El Salvador|N|San Salvador
Nicaragua|N|Managua
Belize|N|Belmopan
Barbados|N|Bridgetown
Trinidad and Tobago/trinidad|N|Port of Spain
Guyana|S|Georgetown
Suriname|S|Paramaribo
Bosnia and Herzegovina/bosnia|E|Sarajevo
North Macedonia/macedonia|E|Skopje
Montenegro|E|Podgorica
Kosovo|E|Pristina
Moldova|E|Chisinau
Malta|E|Valletta
Cyprus|EA|Nicosia
Liechtenstein|E|Vaduz
Andorra|E|Andorra la Vella
San Marino|E|San Marino
Georgia|AE|Tbilisi
Armenia|AE|Yerevan
Azerbaijan|AE|Baku
Uzbekistan|A|Tashkent
Oman|A|Muscat
Bahrain|A|Manama
Maldives|A|Male
Sierra Leone|F|Freetown
Liberia|F|Monrovia
Gambia|F|Banjul
Guinea|F|Conakry
Togo|F|Lome
Benin|F|Porto-Novo
Burkina Faso|F|Ouagadougou
Gabon|F|Libreville
Malawi|F|Lilongwe
Burundi|F|Gitega
Eritrea|F|Asmara
Djibouti|F|Djibouti
South Sudan|F|Juba
Republic of the Congo/congo/congo brazzaville|F|Brazzaville
Central African Republic|F|Bangui
Mauritius|F|Port Louis
Seychelles|F|Victoria
Mauritania|F|Nouakchott
Bhutan|A|Thimphu
Turkmenistan|A|Ashgabat
Tajikistan|A|Dushanbe
Kyrgyzstan|A|Bishkek
Brunei|A|Bandar Seri Begawan
Samoa|O|Apia
Tonga|O|Nuku'alofa
Saint Lucia/st lucia|N|Castries
Grenada|N|Saint George's/st georges
Antigua and Barbuda/antigua|N|Saint John's/st johns
Cape Verde/cabo verde|F|Praia
Lesotho|F|Maseru
Eswatini/swaziland|F|Mbabane/lobamba
Equatorial Guinea|F|Malabo/ciudad de la paz
Dominica|N|Roseau
Vanuatu|O|Port Vila
Solomon Islands|O|Honiara
Saint Kitts and Nevis/st kitts/st kitts and nevis|N|Basseterre
Saint Vincent and the Grenadines/st vincent/st vincent and the grenadines|N|Kingstown
Timor-Leste/east timor|A|Dili
Guinea-Bissau|F|Bissau
Comoros|F|Moroni
Sao Tome and Principe/sao tome|F|Sao Tome
Micronesia/federated states of micronesia|O|Palikir
Marshall Islands|O|Majuro
Kiribati|O|Tarawa/south tarawa
Palau|O|Ngerulmud
Nauru|O|Yaren
Tuvalu|O|Funafuti`;
const LANDLOCKED = 'Switzerland,Austria,Hungary,Czechia,Slovakia,Serbia,Belarus,Luxembourg,Vatican City,Liechtenstein,Andorra,San Marino,Moldova,North Macedonia,Kosovo,Afghanistan,Nepal,Mongolia,Kazakhstan,Laos,Bhutan,Uzbekistan,Turkmenistan,Tajikistan,Kyrgyzstan,Armenia,Azerbaijan,Bolivia,Paraguay,Ethiopia,Uganda,Zimbabwe,Zambia,Botswana,Rwanda,Mali,Niger,Chad,Burkina Faso,Malawi,Burundi,South Sudan,Central African Republic,Lesotho,Eswatini';
const ELEMENTS = 'Oxygen,Hydrogen,Gold,Carbon,Helium,Iron,Silver,Nitrogen,Copper,Sodium,Neon,Lead,Calcium,Potassium,Aluminium/aluminum,Zinc,Mercury,Lithium,Magnesium,Uranium,Chlorine,Nickel,Tin,Platinum,Titanium,Sulfur/sulphur,Silicon,Phosphorus,Fluorine,Iodine,Argon,Plutonium,Radium,Cobalt,Boron,Beryllium,Chromium,Manganese,Tungsten/wolfram,Radon,Krypton,Xenon,Bromine,Arsenic,Barium,Caesium/cesium,Palladium,Polonium,Einsteinium,Strontium,Vanadium,Bismuth,Selenium,Cadmium,Gallium,Germanium,Rubidium,Francium,Americium,Curium,Zirconium,Thorium,Antimony,Iridium,Osmium,Rhodium,Scandium,Molybdenum,Californium,Tellurium,Indium,Neodymium,Mendelevium,Nobelium,Berkelium,Fermium,Thallium,Niobium,Yttrium,Technetium,Ruthenium,Tantalum,Cerium,Europium,Astatine,Actinium,Neptunium,Rutherfordium,Bohrium,Copernicium,Oganesson,Lanthanum,Samarium,Gadolinium,Promethium,Lawrencium,Erbium,Ytterbium,Holmium,Hafnium,Rhenium,Seaborgium,Meitnerium,Darmstadtium,Roentgenium,Dubnium,Hassium,Tennessine,Livermorium,Terbium,Thulium,Lutetium,Dysprosium,Praseodymium,Protactinium,Nihonium,Flerovium,Moscovium';
const STATES = 'California|Sacramento;Texas|Austin;New York|Albany;Florida|Tallahassee;Hawaii|Honolulu;Alaska|Juneau;Nevada|Carson City;Arizona|Phoenix;Colorado|Denver;Georgia|Atlanta;Massachusetts|Boston;Washington|Olympia;Illinois|Springfield;Ohio|Columbus;Michigan|Lansing;New Jersey|Trenton;Pennsylvania|Harrisburg;Virginia|Richmond;Louisiana|Baton Rouge;Tennessee|Nashville;Oregon|Salem;Utah|Salt Lake City;Alabama|Montgomery;Kansas|Topeka;North Carolina|Raleigh;Maine|Augusta;Minnesota|Saint Paul/st paul;Mississippi|Jackson;New Mexico|Santa Fe;South Carolina|Columbia;Wisconsin|Madison;Oklahoma|Oklahoma City;Kentucky|Frankfort;Indiana|Indianapolis;Maryland|Annapolis;Montana|Helena;Vermont|Montpelier;Idaho|Boise;Connecticut|Hartford;Missouri|Jefferson City;Iowa|Des Moines;Wyoming|Cheyenne;Arkansas|Little Rock;North Dakota|Bismarck;Nebraska|Lincoln;New Hampshire|Concord;South Dakota|Pierre;Rhode Island|Providence;West Virginia|Charleston;Delaware|Dover';

const LISTS = {
'A fruit':'Apple,Banana,Orange,Strawberry,Grape,Mango,Pineapple,Watermelon,Pear,Peach,Cherry,Blueberry,Lemon,Kiwi,Raspberry,Lime,Plum,Melon,Coconut,Blackberry,Grapefruit,Papaya,Pomegranate,Apricot,Avocado,Tomato,Fig,Cantaloupe,Honeydew,Tangerine,Cranberry,Clementine,Passion fruit,Dragon fruit/pitaya,Nectarine,Lychee/litchi,Guava,Date,Mandarin,Starfruit/carambola,Olive,Satsuma,Gooseberry,Blackcurrant,Persimmon,Durian,Jackfruit,Kumquat,Redcurrant,Elderberry,Plantain,Mulberry,Quince,Rambutan,Boysenberry,Pomelo,Yuzu,Acai,Prickly pear,Goji berry,Mangosteen,Tamarind,Breadfruit,Blood orange,Ugli fruit,Huckleberry,Loganberry,Longan,Bergamot,Damson,Cloudberry,Sapodilla,Soursop,Loquat,Pawpaw,Cherimoya/custard apple,Physalis,Calamansi,Tayberry,Medlar,Salak/snake fruit,Tamarillo,Jabuticaba,Feijoa,Ackee,Lingonberry,Citron,Sloe,Tangelo,Greengage,Buddhas hand,Miracle fruit,Marula',
'A vegetable':'Carrot,Broccoli,Potato,Cucumber,Lettuce,Onion,Spinach,Pepper/bell pepper,Peas/pea,Cauliflower,Cabbage,Corn/sweetcorn,Celery,Tomato,Kale,Asparagus,Sweet potato,Eggplant/aubergine,Garlic,Zucchini/courgette,Mushroom,Green beans/runner bean,Brussels sprouts,Radish,Beet/beetroot,Turnip,Leek,Pumpkin,Squash,Artichoke,Parsnip,Okra,Butternut squash,Arugula/rocket,Yam,Bok choy/pak choi,Chard/swiss chard,Shallot,Watercress,Fennel,Rhubarb,Collard greens,Rutabaga/swede,Endive,Radicchio,Kohlrabi,Cassava,Edamame,Daikon/mooli,Chicory,Romanesco,Taro,Jicama,Celeriac/celery root,Broccolini/tenderstem,Lotus root,Water chestnut,Broccoli rabe/rapini,Bamboo shoots,Sorrel,Mizuna,Escarole,Mustard greens,Jerusalem artichoke/sunchoke,Chayote,Samphire,Fiddlehead,Salsify,Cardoon,Kai lan/gai lan,Burdock,Nopales/cactus,Crosne,Oca',
'A type of cheese':'Cheddar,Mozzarella,Parmesan/parmigiano reggiano,Swiss,Brie,Feta,Gouda,Blue cheese,American,Goat cheese,Cream cheese,Cottage cheese,Provolone,Ricotta,Pepper jack,Camembert,Monterey jack,Halloumi,Colby,Gruyere,String cheese,Edam,Stilton,Gorgonzola,Roquefort,Havarti,Mascarpone,Red Leicester,Muenster,Paneer,Emmental,Manchego,Pecorino/pecorino romano,Asiago,Burrata,Wensleydale,Queso fresco,Cotija,Limburger,Double Gloucester,Fontina,Boursin,Raclette,Port Salut,Grana Padano,Jarlsberg,Babybel,Oaxaca,Cheshire,Taleggio,Lancashire,Caerphilly,Comte,Reblochon,Munster,Epoisses,Cornish Yarg,Stinking Bishop,Brunost,Danish blue,Cambozola,Stracchino,Scamorza,Caciocavallo,Morbier,Tilsit,Pont-leveque,Chaource,Cantal,Mimolette,Casu marzu,Humboldt Fog,Cabrales,Vacherin,Tomme de Savoie,Leerdammer,Quark,Gjetost',
'A pasta shape':'Spaghetti,Penne,Macaroni,Lasagna/lasagne,Fettuccine,Ravioli,Linguine,Fusilli,Rigatoni,Farfalle/bow tie,Tortellini,Tagliatelle,Shells/conchiglie,Angel hair/capellini,Orzo,Rotini,Ziti,Gnocchi,Vermicelli,Orecchiette,Pappardelle,Cannelloni,Bucatini,Cavatappi,Manicotti,Gemelli,Tortelloni,Ditalini,Campanelle,Cavatelli,Mafalda/mafaldine,Radiatori,Rotelle/wagon wheels,Casarecce,Trofie,Paccheri,Stelline,Agnolotti,Fregola,Strozzapreti,Pici,Garganelli,Cappelletti,Mezzelune,Anelli,Bigoli,Calamarata,Lumache,Cascatelli,Gigli,Tonnarelli,Acini di pepe,Busiate,Culurgiones,Lorighittas,Su filindeu,Corzetti',
'A musical instrument':'Guitar,Piano,Drums/drum/drum kit,Violin,Flute,Trumpet,Saxophone/sax,Clarinet,Cello,Bass/bass guitar,Harp,Trombone,Tuba,Ukulele,Keyboard,Recorder,Viola,Triangle,Banjo,Harmonica,French horn,Oboe,Tambourine,Accordion,Xylophone,Organ,Bagpipes,Bassoon,Double bass,Piccolo,Maracas,Cymbals,Mandolin,Synthesizer/synth,Electric guitar,Harpsichord,Sitar,Bongos,Kazoo,Cowbell,Lute,Lyre,Glockenspiel,Timpani/kettledrum,Didgeridoo,Marimba,Euphonium,Cornet,Bugle,Theremin,Castanets,Pan pipes/pan flute,Djembe,Cor anglais/english horn,Tabla,Steel drum/steelpan,Gong,Conga,Vibraphone,Ocarina,Kalimba/mbira,Zither,Cajon,Clavichord,Otamatone,Fiddle,Koto,Erhu,Balalaika,Shamisen,Hurdy-gurdy,Concertina,Sousaphone,Bouzouki,Flugelhorn,Dulcimer,Tin whistle,Celesta,Shakuhachi,Oud,Bodhran,Pipa,Guiro,Duduk,Gamelan,Sackbut,Glass harmonica/glass armonica,Alphorn,Ondes martenot,Hang drum/handpan,Nyckelharpa,Contrabassoon,Vuvuzela,Charango,Kora,Crumhorn,Serpent,Keytar,Melodica',
'A dog breed':'Labrador/lab/labrador retriever,Golden retriever,Poodle,German shepherd/alsatian,Pug,Bulldog/english bulldog,Beagle,Chihuahua,Husky/siberian husky,Dalmatian,Rottweiler,Corgi/pembroke welsh corgi,Dachshund/sausage dog,Border collie,Boxer,French bulldog/frenchie,Yorkshire terrier/yorkie,Shih tzu,Great Dane,Doberman/doberman pinscher,Pomeranian,Pit bull/pitbull,Greyhound,Jack Russell/jack russell terrier,Cocker spaniel,Collie,Saint Bernard/st bernard,Australian shepherd/aussie,Maltese,Schnauzer,Shiba inu,Bernese mountain dog,Boston terrier,Akita,Springer spaniel,Cavalier King Charles spaniel/king charles spaniel,Bichon frise,Mastiff,Basset hound,Bull terrier,Whippet,Bloodhound,Staffordshire bull terrier/staffy,Scottish terrier/scottie,Samoyed,Newfoundland,Chow chow/chow,West Highland terrier/westie,Irish setter,Havanese,Cane corso,Alaskan malamute/malamute,Weimaraner,Sheepdog/old english sheepdog,Afghan hound,Pointer,Vizsla,Airedale terrier/airedale,Pekingese,Shar pei,Irish wolfhound,Shetland sheepdog/sheltie,Papillon,Lhasa apso,Rhodesian ridgeback,Cairn terrier,Foxhound,Blue heeler/australian cattle dog,Basenji,Great Pyrenees,Leonberger,Border terrier,Saluki,Borzoi,Italian greyhound,Fox terrier,Belgian Malinois/malinois,Setter/gordon setter,Bullmastiff,Rat terrier,Coonhound,Keeshond,Kelpie,Komondor,Puli,Brussels griffon,Norfolk terrier,Bedlington terrier,Lagotto Romagnolo,Bouvier des Flandres,Schipperke,Tibetan mastiff,Portuguese water dog,Norwegian elkhound,Dandie Dinmont,Otterhound,Xoloitzcuintli/xolo,Azawakh,Lurcher,Dogo Argentino,Kooikerhondje,Lundehund/norwegian lundehund,Kuvasz,Spinone Italiano,Boerboel,Affenpinscher',
'A bird':'Eagle/bald eagle,Pigeon,Robin,Parrot,Crow,Owl,Penguin,Chicken,Seagull/gull,Duck,Sparrow,Flamingo,Hawk,Swan,Ostrich,Peacock,Blue jay,Cardinal,Dove,Turkey,Falcon,Goose,Hummingbird,Raven,Magpie,Woodpecker,Toucan,Pelican,Vulture,Finch,Blackbird,Canary,Emu,Kingfisher,Swallow,Stork,Macaw,Heron,Cockatoo,Budgie/budgerigar,Kiwi,Puffin,Starling,Pheasant,Albatross,Quail,Condor,Osprey,Crane,Wren,Lark,Cuckoo,Kookaburra,Nightingale,Kite,Blue tit,Thrush,Cassowary,Partridge,Roadrunner,Cormorant,Swift,Jackdaw,Rook,Ibis,Buzzard,Kestrel,Chickadee,Oriole,Grouse,Goldfinch,Loon,Mockingbird,Lyrebird,Bluebird,Spoonbill,Moorhen,Plover,Coot,Sandpiper,Egret,Warbler,Jay,Shoebill,Hoopoe,Hornbill,Tern,Gannet,Kakapo,Bullfinch,Rhea,Curlew,Kea,Secretary bird,Bee-eater,Lapwing,Cockatiel,Avocet,Chaffinch,Dipper,Nuthatch,Waxwing,Wagtail,Bittern,Booby,Frigatebird,Quetzal,Nightjar,Snipe,Potoo,Hoatzin,Woodcock,Guillemot,Razorbill,Capercaillie,Bustard,Shrike,Frogmouth,Turnstone,Oystercatcher,Petrel,Tanager,Grebe,Merganser,Skua,Mynah,Bowerbird,Weaver',
'A dinosaur':'Tyrannosaurus rex/t rex/trex/tyrannosaurus,Triceratops,Velociraptor/raptor,Stegosaurus,Brachiosaurus,Diplodocus,Spinosaurus,Ankylosaurus,Brontosaurus,Allosaurus,Iguanodon,Parasaurolophus,Pachycephalosaurus,Megalosaurus,Dilophosaurus,Giganotosaurus,Compsognathus,Gallimimus,Apatosaurus,Carnotaurus,Utahraptor,Archaeopteryx,Deinonychus,Oviraptor,Protoceratops,Argentinosaurus,Indominus,Styracosaurus,Baryonyx,Coelophysis,Troodon,Microraptor,Therizinosaurus,Hadrosaurus,Maiasaura,Edmontosaurus,Ceratosaurus,Corythosaurus,Plateosaurus,Patagotitan,Carcharodontosaurus,Tarbosaurus,Psittacosaurus,Albertosaurus,Gorgosaurus,Camarasaurus,Titanosaurus,Dreadnoughtus,Kentrosaurus,Euoplocephalus,Ornithomimus,Struthiomimus,Eoraptor,Herrerasaurus,Suchomimus,Lambeosaurus,Ouranosaurus,Torosaurus,Pachyrhinosaurus,Dracorex,Stygimoloch,Hypsilophodon,Sinosauropteryx,Deinocheirus,Yutyrannus,Nigersaurus,Mamenchisaurus,Amargasaurus,Heterodontosaurus,Citipati,Mussaurus,Borealopelta,Concavenator,Cryolophosaurus,Gastonia,Yi qi'.replace('Indominus,',''),
'A tree':'Oak,Pine,Maple,Birch,Willow/weeping willow,Apple,Palm,Cherry/cherry blossom,Redwood,Ash,Elm,Fir,Cedar,Sycamore,Spruce,Beech,Chestnut/horse chestnut,Sequoia,Poplar,Eucalyptus,Magnolia,Walnut,Holly,Yew,Cypress,Lemon,Orange,Dogwood,Hickory,Olive,Hazel,Aspen,Juniper,Mahogany,Teak,Acacia,Baobab,Banyan,Pecan,Rowan,Alder,Larch,Hawthorn,Bonsai,Hemlock,Monkey puzzle,Plane/london plane,Ginkgo,Cottonwood,Fig,Pear,Coconut,Mango,Ebony,Balsa,Rubber,Linden/lime/basswood,Laurel,Jacaranda,Mulberry,Mangrove,Banksia,Locust,Hornbeam,Laburnum,Elder,Sweetgum,Tulip,Kapok,Joshua,Almond,Cacao,Neem,Sassafras,Sandalwood,Buckeye,Box,Catalpa,Tamarind,Whitebeam,Wattle,Blackthorn,Kauri,Ironwood,Persimmon,Dragon blood,Paulownia,Handkerchief,Osage orange,Whitethorn,Zelkova,Hophornbeam,Katsura'.replace('Bonsai,',''),
'A flower':'Rose,Daisy,Tulip,Sunflower,Lily,Daffodil,Orchid,Violet,Dandelion,Poppy,Lavender,Carnation,Marigold,Iris,Petunia,Hydrangea,Bluebell,Pansy,Chrysanthemum/mum,Peony,Buttercup,Snowdrop,Lilac,Jasmine,Geranium,Begonia,Dahlia,Hibiscus,Hyacinth,Crocus,Daylily,Foxglove,Snapdragon,Forget-me-not,Magnolia,Primrose,Azalea,Lotus,Zinnia,Honeysuckle,Camellia,Aster,Sweet pea,Gardenia,Freesia,Impatiens/busy lizzie,Gladiolus/gladioli,Fuchsia,Lupin/lupine,Anemone,Delphinium,Rhododendron,Morning glory,Lily of the valley,Clematis,Edelweiss,Wisteria,Columbine,Cornflower,Heather,Baby\'s breath/gypsophila,Amaryllis,Cosmos,Nasturtium,Bird of paradise,Hollyhock,Cyclamen,Echinacea/coneflower,Hellebore,Bougainvillea,Phlox,Ranunculus,Allium,Calla lily,Verbena,Plumeria/frangipani,Black-eyed Susan,Poinsettia,Stargazer,Agapanthus,Aquilegia,Alstroemeria,Protea,Salvia,Yarrow,Gerbera,Wallflower,Cowslip,Oleander,Larkspur,Love-in-a-mist/nigella,Red hot poker/kniphofia,Fritillary,Astilbe,Scabious,Dianthus,Trillium,Bromeliad,Gentian,Passionflower,Corpse flower,Campion,Aconite/wolfsbane/monkshood,Nemesia,Bleeding heart,Osteospermum',
'A bone in the human body':'Femur/thigh bone,Skull/cranium,Rib,Tibia/shin,Fibula,Humerus,Spine/vertebra/backbone,Radius,Ulna,Patella/kneecap,Pelvis/hip,Jaw/mandible/jawbone,Clavicle/collarbone,Scapula/shoulder blade,Sternum/breastbone,Coccyx/tailbone,Metacarpal,Metatarsal,Phalanges/phalanx,Stapes/stirrup,Sacrum,Carpal,Tarsal,Heel/calcaneus,Malleus/hammer,Incus/anvil,Maxilla,Cheekbone/zygomatic,Hyoid,Atlas,Nasal,Talus,Axis,Scaphoid,Ilium,Temporal,Frontal,Occipital,Parietal,Sphenoid,Ethmoid,Vomer,Ischium,Pubis,Lacrimal,Palatine,Cuboid,Navicular,Lunate,Hamate,Trapezium,Trapezoid,Capitate,Pisiform,Triquetral/triquetrum,Cuneiform,Inferior nasal concha/nasal concha',
'A US president (surname is fine)':'Trump/donald trump,Obama/barack obama,Biden/joe biden,Lincoln/abraham lincoln,Washington/george washington,Bush/george bush/george w bush,Clinton/bill clinton,Kennedy/jfk/john f kennedy,Nixon/richard nixon,Reagan/ronald reagan,Roosevelt/fdr/franklin roosevelt/theodore roosevelt/teddy roosevelt,Jefferson/thomas jefferson,Carter/jimmy carter,Adams/john adams/john quincy adams,Jackson/andrew jackson,Ford/gerald ford,Truman/harry truman,Eisenhower/dwight eisenhower,Johnson/lyndon johnson/lbj/andrew johnson,Grant/ulysses grant,Wilson/woodrow wilson,Madison/james madison,Hoover/herbert hoover,Monroe/james monroe,Taft/william taft,Coolidge/calvin coolidge,McKinley/william mckinley,Garfield/james garfield,Cleveland/grover cleveland,Harding/warren harding,Polk/james polk,Harrison/benjamin harrison/william henry harrison,Hayes/rutherford hayes,Buchanan/james buchanan,Van Buren/martin van buren,Tyler/john tyler,Pierce/franklin pierce,Taylor/zachary taylor,Arthur/chester arthur,Fillmore/millard fillmore',
'A Shakespeare play':'Romeo and Juliet,Hamlet,Macbeth,Othello,A Midsummer Night\'s Dream,King Lear,The Tempest,Twelfth Night,Julius Caesar,Much Ado About Nothing,The Merchant of Venice,Richard III,The Taming of the Shrew,Henry V,Antony and Cleopatra,As You Like It,The Winter\'s Tale,The Comedy of Errors,Henry IV/henry iv part 1/henry iv part 2,Titus Andronicus,Richard II,Henry VIII,Measure for Measure,Coriolanus,All\'s Well That Ends Well,The Merry Wives of Windsor,Love\'s Labour\'s Lost,Henry VI/henry vi part 1/henry vi part 2/henry vi part 3,The Two Gentlemen of Verona,Troilus and Cressida,King John,Cymbeline,Timon of Athens,Pericles,The Two Noble Kinsmen,Edward III',
'One of the original 151 Pokémon':'Pikachu,Charizard,Bulbasaur,Squirtle,Charmander,Mewtwo,Mew,Eevee,Snorlax,Gengar,Jigglypuff,Meowth,Blastoise,Psyduck,Magikarp,Gyarados,Venusaur,Ditto,Dragonite,Raichu,Pidgey,Vulpix,Onix,Cubone,Lapras,Charmeleon,Ivysaur,Wartortle,Geodude,Machamp,Articuno,Zapdos,Moltres,Caterpie,Butterfree,Rattata,Koffing,Ekans,Alakazam,Abra,Clefairy,Oddish,Slowpoke,Slowbro,Growlithe,Arcanine,Vaporeon,Jolteon,Flareon,Mr Mime,Scyther,Haunter,Gastly,Ninetales,Zubat,Diglett,Dugtrio,Beedrill,Weedle,Pidgeot,Pidgeotto,Arbok,Sandshrew,Sandslash,Machop,Kadabra,Ponyta,Rapidash,Magnemite,Magneton,Farfetch\'d,Weezing,Chansey,Staryu,Starmie,Jynx,Electabuzz,Magmar,Pinsir,Tauros,Kabuto,Aerodactyl,Dratini,Dragonair,Porygon,Omanyte,Golem,Graveler,Marowak,Hitmonlee,Hitmonchan,Wigglytuff,Clefable,Golbat,Nidoking,Nidoqueen,Persian,Mankey,Primeape,Poliwag,Poliwhirl,Poliwrath,Machoke,Bellsprout,Victreebel,Tentacool,Tentacruel,Muk,Grimer,Cloyster,Shellder,Drowzee,Hypno,Krabby,Kingler,Voltorb,Electrode,Exeggcute,Exeggutor,Rhyhorn,Rhydon,Horsea,Seadra,Goldeen,Seaking,Lickitung,Tangela,Kangaskhan,Raticate,Spearow,Fearow,Metapod,Kakuna,Vileplume,Gloom,Paras,Parasect,Venonat,Venomoth,Golduck,Weepinbell,Nidoran,Nidorina,Nidorino,Doduo,Dodrio,Seel,Dewgong,Kabutops,Omastar',
'A Pixar feature film':'Toy Story,Finding Nemo,Cars,The Incredibles/incredibles,Up,Inside Out,Monsters Inc/monsters incorporated,WALL-E,Ratatouille,Coco,Brave,Finding Dory,A Bug\'s Life/bugs life,Toy Story 3,Toy Story 2,Soul,Inside Out 2,Turning Red,Luca,Incredibles 2,Monsters University,Toy Story 4,Lightyear,Elemental,Cars 2,Onward,Cars 3,The Good Dinosaur,Elio,Toy Story 5,Hoppers',
'A Disney Animation Studios feature film':'The Lion King,Frozen,Aladdin,Beauty and the Beast,The Little Mermaid,Cinderella,Moana,Snow White/snow white and the seven dwarfs,Encanto,Tangled,Mulan,Sleeping Beauty,Bambi,Dumbo,Pinocchio,Peter Pan,The Jungle Book,Zootopia/zootropolis,Lilo and Stitch,Pocahontas,Hercules,Tarzan,Frozen 2/frozen ii,Alice in Wonderland,101 Dalmatians/one hundred and one dalmatians,Wreck-It Ralph,Big Hero 6,The Princess and the Frog,Lady and the Tramp,Robin Hood,The Aristocats,Winnie the Pooh/the many adventures of winnie the pooh,Fantasia,The Hunchback of Notre Dame,The Emperor\'s New Groove,Moana 2,Zootopia 2/zootropolis 2,Wish,The Fox and the Hound,The Sword in the Stone,Treasure Planet,Atlantis/atlantis the lost empire,Bolt,Brother Bear,Chicken Little,Raya and the Last Dragon,Ralph Breaks the Internet,Meet the Robinsons,Strange World,Oliver and Company,The Great Mouse Detective/basil the great mouse detective,The Rescuers,The Black Cauldron,Home on the Range,Fantasia 2000,Dinosaur,The Rescuers Down Under,The Three Caballeros,Saludos Amigos,The Adventures of Ichabod and Mr Toad,Make Mine Music,Fun and Fancy Free,Melody Time',
'A James Bond film':'Skyfall,Casino Royale,Goldfinger,No Time to Die,Dr No,GoldenEye,Quantum of Solace,Spectre,Live and Let Die,The Spy Who Loved Me,From Russia with Love,Moonraker,Die Another Day,Diamonds Are Forever,Thunderball,Octopussy,You Only Live Twice,The Man with the Golden Gun,Tomorrow Never Dies,The World Is Not Enough,For Your Eyes Only,A View to a Kill,Licence to Kill/license to kill,On Her Majesty\'s Secret Service,The Living Daylights,Never Say Never Again',
'A city that has hosted the Summer Olympics':'London,Paris,Tokyo,Rio de Janeiro/rio,Beijing,Athens,Los Angeles/la,Sydney,Atlanta,Barcelona,Berlin,Seoul,Rome,Moscow,Mexico City,Munich,Montreal,Melbourne,Stockholm,Amsterdam,Helsinki,St Louis/saint louis,Antwerp',
'An NBA team':'Los Angeles Lakers/lakers,Golden State Warriors/warriors,Chicago Bulls/bulls,Boston Celtics/celtics,Miami Heat/heat,New York Knicks/knicks,Dallas Mavericks/mavericks/mavs,Cleveland Cavaliers/cavaliers/cavs,San Antonio Spurs/spurs,Oklahoma City Thunder/thunder/okc,Houston Rockets/rockets,Philadelphia 76ers/76ers/sixers,Denver Nuggets/nuggets,Milwaukee Bucks/bucks,Toronto Raptors/raptors,Brooklyn Nets/nets,Los Angeles Clippers/clippers,Phoenix Suns/suns,Minnesota Timberwolves/timberwolves/wolves,Detroit Pistons/pistons,Orlando Magic/magic,Atlanta Hawks/hawks,Indiana Pacers/pacers,Utah Jazz/jazz,Portland Trail Blazers/trail blazers/blazers,Sacramento Kings/kings,Memphis Grizzlies/grizzlies,Charlotte Hornets/hornets,New Orleans Pelicans/pelicans,Washington Wizards/wizards',
'An NFL team':'Kansas City Chiefs/chiefs,Dallas Cowboys/cowboys,New England Patriots/patriots/pats,Philadelphia Eagles/eagles,Green Bay Packers/packers,San Francisco 49ers/49ers/niners,New York Giants/giants,Pittsburgh Steelers/steelers,Chicago Bears/bears,Buffalo Bills/bills,Miami Dolphins/dolphins,New York Jets/jets,Seattle Seahawks/seahawks,Baltimore Ravens/ravens,Detroit Lions/lions,Denver Broncos/broncos,Minnesota Vikings/vikings,Las Vegas Raiders/raiders,Los Angeles Rams/rams,Tampa Bay Buccaneers/buccaneers/bucs,Cincinnati Bengals/bengals,New Orleans Saints/saints,Cleveland Browns/browns,Washington Commanders/commanders,Atlanta Falcons/falcons,Los Angeles Chargers/chargers,Indianapolis Colts/colts,Houston Texans/texans,Carolina Panthers/panthers,Arizona Cardinals/cardinals,Tennessee Titans/titans,Jacksonville Jaguars/jaguars/jags',
'A letter of the Greek alphabet':'Alpha,Beta,Omega,Delta,Gamma,Pi,Sigma,Theta,Epsilon,Lambda,Phi,Omicron,Zeta,Kappa,Psi,Mu,Iota,Eta,Chi,Rho,Tau,Upsilon,Nu,Xi',
'A gemstone':'Diamond,Ruby,Emerald,Sapphire,Amethyst,Pearl,Topaz,Opal,Garnet,Jade,Aquamarine,Turquoise,Amber,Quartz/rose quartz,Peridot,Onyx,Citrine,Moonstone,Tanzanite,Obsidian,Lapis lazuli,Tourmaline,Agate,Jasper,Malachite,Zircon,Tiger\'s eye,Moissanite,Morganite,Bloodstone,Alexandrite,Labradorite,Spinel,Carnelian,Coral,Jet,Sunstone,Fluorite,Hematite,Beryl,Chalcedony,Aventurine,Rhodonite,Rhodochrosite,Larimar,Kunzite,Iolite,Sodalite,Chrysoprase,Azurite,Sardonyx,Apatite,Ammolite,Heliodor,Tsavorite,Painite,Benitoite,Taaffeite,Chrysoberyl,Kyanite,Sphene/titanite,Larvikite,Charoite,Paraiba',
'A dance or dance style':'Ballet,Tango,Salsa,Waltz,Tap,Hip hop,Breakdancing/breaking,Jazz,Ballroom,Foxtrot,Cha-cha/cha cha cha,Samba,Rumba,Swing,Macarena,Line dance,Contemporary,Quickstep,Flamenco,Jive,Belly dance,Twerking,Disco,Paso doble,Charleston,Polka,Bachata,Modern,Moonwalk,Square dance,Irish dance/riverdance,Lindy hop,Viennese waltz,Limbo,Mambo,Twist,Floss,Merengue,Hula,Bollywood,Pole dance,Conga,Ceilidh,Morris dance,Popping,Krump,Voguing/vogue,Cancan,Haka,Lambada,Hokey cokey/hokey pokey,Capoeira,Jitterbug,Reggaeton,Kizomba,Locking,Clogging,Bolero,Bhangra,Tarantella,Minuet,Highland fling,Gavotte,Zumba,Shuffle,Kathak,Bharatanatyam,Mazurka,Zouk,Boogie-woogie,Black bottom,Pasodoble,Kathakali,Quadrille,Turkey trot,Butoh,Balboa,Sarabande,Galliard,Csardas,Sardana,Odissi'.replace('Pasodoble,',''),
'A herb or spice':'Basil,Salt,Pepper/black pepper,Oregano,Thyme,Parsley,Cinnamon,Rosemary,Paprika,Cumin,Mint,Garlic/garlic powder,Coriander/cilantro,Ginger,Turmeric,Chilli/chili/chili powder/chilli powder,Sage,Nutmeg,Cayenne,Dill,Bay leaf,Cardamom,Cloves,Saffron,Chives,Vanilla,Tarragon,Curry powder,Star anise,Allspice,Fennel,Mustard,Lemongrass,Fenugreek,Garam masala,Marjoram,Sumac,Lavender,Mace,Caraway,Aniseed/anise,Chervil,Juniper,Zaatar,Celery seed,Sesame,Poppy seed,Sichuan pepper/szechuan pepper,Borage,Lovage,Asafoetida/hing,Wasabi,Galangal,Kaffir lime leaf/makrut lime leaf,Annatto/achiote,Nigella,Sorrel,Savory/summer savory,Pink peppercorn,Grains of paradise,Long pepper,Epazote,Hyssop,Curry leaf,Mahlab,Amchur,Ajwain/carom,Tonka bean,Bergamot,Shiso/perilla,Lemon balm,Angelica,Dukkah,Woodruff,Sweet cicely,Licorice/liquorice'.replace('Salt,',''),
'A cocktail':'Margarita,Mojito,Martini,Cosmopolitan/cosmo,Pina colada,Old Fashioned,Bloody Mary,Manhattan,Daiquiri,Long Island iced tea,Espresso martini,Sex on the Beach,Negroni,Moscow mule,Tequila sunrise,Aperol spritz,Gin and tonic,Whiskey sour,Mai Tai,White Russian,Mimosa,Screwdriver,Bellini,Mint julep,Black Russian,Sangria,Tom Collins,Gimlet,Pornstar martini,Singapore sling,Dark and stormy,Sidecar,Caipirinha,Irish coffee,Sazerac,Zombie,Blue lagoon,Paloma,French 75,Pimms/pimms cup,Hurricane,Cuba libre,Kir royale,Tequila slammer,Woo woo,Harvey Wallbanger,Amaretto sour,Lemon drop,Boulevardier,Pisco sour,Aviation,Snowball,Mudslide,Americano,White lady,Bramble,Grasshopper,Rusty nail,Sea breeze,Corpse reviver,Ramos gin fizz/gin fizz,Penicillin,Vesper,Bees knees,Buck\'s fizz,Last word,Paper plane,Clover club,Brandy Alexander,Rob Roy,Fuzzy navel,Alabama slammer,Hanky panky,Stinger,Vieux carre,Blood and sand,Jungle bird,Painkiller,Michelada,Bijou,Trinidad sour,Naked and famous,Tommys margarita,Southside,Zaza'.replace(',Zaza',''),
'A board game':'Monopoly,Chess,Scrabble,Clue/cluedo,Checkers/draughts,Risk,Sorry,Candy Land,Life/the game of life/game of life,Catan/settlers of catan,Snakes and Ladders/chutes and ladders,Battleship/battleships,Connect 4/connect four,Trivial Pursuit,Operation,Trouble,Ticket to Ride,Backgammon,Guess Who,Mouse Trap,Pictionary,Ludo,Pandemic,Go,Carcassonne,Hungry Hungry Hippos,Parcheesi,Stratego,Othello/reversi,Mastermind,Jenga,Boggle,Mancala,Codenames,Wingspan,Azul,Betrayal at House on the Hill/betrayal,Gloomhaven,Chinese checkers,Dungeons and Dragons,Articulate,Cranium,Twister,Splendor,7 Wonders,Diplomacy,Terraforming Mars,Taboo,Balderdash,Axis and Allies,Agricola,Dominion,Scythe,Arkham Horror,Shogi,Scotland Yard,Labyrinth,Root,Rummikub,Dixit,Everdell,Senet,Blokus,Puerto Rico,Game of the Goose,Twilight Imperium,Twilight Struggle,Mahjong,Nine Men\'s Morris,Camel Up,Hive,Xiangqi,Brass Birmingham,Photosynthesis,Qwirkle,Kingdomino,Ark Nova,Spirit Island,Quoridor,Cascadia,Santorini,Tigris and Euphrates,Power Grid,Royal Game of Ur,Hnefatafl',
'A type of hat or headgear':'Baseball cap/cap,Beanie,Top hat,Cowboy hat/stetson,Fedora,Beret,Sombrero,Bucket hat,Sun hat,Helmet,Bowler/derby,Crown,Party hat,Hard hat,Straw hat,Santa hat,Visor,Trucker hat,Flat cap,Chef hat/toque,Turban,Witch hat,Bobble hat,Panama,Fez,Bonnet,Trilby,Trapper/ushanka,Boater,Tiara,Hood,Headband,Newsboy cap,Balaclava,Bandana,Wizard hat,Mortarboard/graduation cap,Deerstalker,Tricorn,Kippah/yarmulke/skullcap,Hijab,Pirate hat,Cloche,Pith helmet,Fascinator,Swimming cap,Bicorne,Tam o shanter,Porkpie/pork pie,Earmuffs,Mitre,Homburg,Bearskin/busby,Sou\'wester,Shako,Jester hat/cap and bells,Wimple,Dunce cap,Slouch hat/akubra,Kepi,Coonskin cap,Glengarry,Snood,Keffiyeh,Durag,Garrison cap,Conical hat,Pillbox,Phrygian cap,Balmoral,Taqiyah,Kufi,Pakol,Biretta,Zucchetto,Hennin,Capotain'.replace('Hood,',''),
'A type of shoe or footwear':'Sneakers/trainers,Boots,Sandals,High heels/heels,Flip-flops,Slippers,Loafers,Crocs,Running shoes,Ballet flats/flats,Clogs,Wellies/wellingtons/rain boots,Cowboy boots,Stilettos,Moccasins,Football boots/cleats,Wedges,Hiking boots,Brogues,Oxfords,Ballet shoes/pointe shoes,Platforms,Pumps,Ice skates,Tap shoes,Slip-ons,Boat shoes/deck shoes,Snow boots,Chelsea boots,Combat boots,Roller skates,Espadrilles,Mules,Ugg/uggs,Ski boots,Sliders/slides,Kitten heels,Mary Janes,Derby/derbies,Desert boots,Bowling shoes,Birkenstocks,Snowshoes,Plimsolls,Dress shoes,Thigh-high boots,Go-go boots,Monk strap/monks,Winklepickers,Gladiator sandals,Ankle boots,Brothel creepers/creepers,Climbing shoes,Slingbacks,High tops,Flippers/fins,Galoshes/overshoes,Jellies/jelly shoes,Water shoes,Peep toes,Jackboots,Huaraches,Waders,Hessian boots,Geta,Sabaton,Chukka/chukkas,Zori,Pattens,Opanci,Jutti,Mukluks,Chopines,Poulaines/crakows,Saddle shoes,Court shoes,Babouche,Golf shoes,Spats',
'A programming language':'Python,JavaScript/js,Java,C++,C,HTML,C#/c sharp,Ruby,PHP,Swift,SQL,Go/golang,Rust,TypeScript,Kotlin,R,CSS,Scratch,Perl,BASIC/visual basic,Scala,Haskell,Lua,MATLAB,COBOL,Fortran,Pascal,Assembly,Dart,Objective-C,Julia,Lisp/common lisp,Clojure,Elixir,Erlang,F#/f sharp,Prolog,Ada,Bash/shell,OCaml,Scheme,Groovy,Zig,Brainfuck,Smalltalk,Delphi,ActionScript,Solidity,APL,Logo,Racket,Nim,PowerShell,ALGOL,Tcl,Forth,CoffeeScript,Elm,Crystal,SAS,Awk,Simula,BCPL,Eiffel,Standard ML/sml/ml,PL/I,Idris,Modula-2,Mojo,LOLCODE,INTERCAL,Whitespace,Piet,ABAP,Agda,Befunge,Malbolge,SNOBOL,Gleam,GDScript,Haxe,D,VHDL,Verilog'.replace('HTML,','').replace('CSS,','').replace('PL/I,','PL1,'),
'A moon in our solar system':'The Moon/moon/luna,Europa,Titan,Io,Ganymede,Callisto,Phobos,Enceladus,Deimos,Triton,Charon,Miranda,Mimas,Titania,Oberon,Ariel,Umbriel,Rhea,Iapetus,Dione,Tethys,Hyperion,Phoebe,Pandora,Amalthea,Prometheus,Puck,Nereid,Proteus,Atlas,Pan,Hydra,Nix,Janus,Calypso,Metis,Juliet,Cordelia,Ophelia,Desdemona,Epimetheus,Daphnis,Despina,Himalia,Adrastea,Thebe,Leda,Elara,Styx,Kerberos,Telesto,Helene,Bianca,Cressida,Portia,Rosalind,Belinda,Caliban,Sycorax,Prospero,Setebos,Galatea,Larissa,Naiad,Thalassa,Hippocamp,Dactyl,Dysnomia,Carme,Ananke,Pasiphae,Sinope,Lysithea,Ymir,Skathi,Mab,Cupid,Perdita,Halimede,Sao,Psamathe,Pallene,Methone,Anthe,Polydeuces',
'A currency used today':'Dollar/us dollar,Euro,Pound/pound sterling,Yen,Peso,Rupee,Yuan/renminbi,Franc/swiss franc,Won,Ruble/rouble,Real,Krona/krone,Dirham,Rand,Dinar,Lira,Shekel,Baht,Zloty,Riyal/rial,Shilling,Ringgit,Forint,Dong,Rupiah,Naira,Taka,Koruna,Hryvnia,Cedi,Leu,Tenge,Birr,Sol,Boliviano,Bolivar,Quetzal,Guarani,Kwacha,Riel,Manat,Lev,Lek,Kyat,Lari,Kina,Lempira,Cordoba,Colon,Balboa,Kip,Dram,Tugrik/togrog,Gourde,Pula,Denar,Som,Afghani,Rufiyaa,Dalasi,Kwanza,Metical,Pataca,Leone,Ngultrum,Vatu,Paanga,Tala,Lilangeni,Loti,Ariary,Nakfa,Ouguiya,Dobra,Somoni'.replace('Lev,',''),
'A sport in the Summer Olympics (any year)':'Swimming,Football/soccer,Gymnastics/artistic gymnastics,Basketball,Tennis,Running/athletics/track and field/track,Volleyball,Diving,Boxing,Cycling,Rowing,Judo,Wrestling,Fencing,Archery,Hockey/field hockey,Table tennis/ping pong,Badminton,Weightlifting,Golf,Skateboarding,Surfing,Water polo,Rugby/rugby sevens,Taekwondo,Handball,Javelin,Sailing,Equestrian/horse riding/dressage/show jumping,Shooting,Long jump,High jump,Pole vault,Triathlon,Marathon,Canoeing/kayaking,Baseball,Karate,Beach volleyball,Discus,Climbing/sport climbing/rock climbing,Hurdles,Breaking/breakdancing,Shot put,Synchronised swimming/artistic swimming/synchronized swimming,Decathlon,Trampoline,Hammer throw,Triple jump,Heptathlon,BMX,Softball,Rhythmic gymnastics,Race walking/walking,Steeplechase,Relay,Modern pentathlon/pentathlon,Tug of war,Cricket,Mountain biking,Lacrosse,Polo,Croquet,Rackets,Rope climbing,Jeu de paume/real tennis,Motorboating,Roque,Basque pelota/pelota',
'A Best Picture Oscar winner':'Titanic,The Godfather,Forrest Gump,Parasite,Gladiator,The Lord of the Rings: The Return of the King/return of the king/lord of the rings,Oppenheimer,Moonlight,Schindler\'s List,Everything Everywhere All at Once,Slumdog Millionaire,The Silence of the Lambs,Gone with the Wind,Casablanca,Rocky,Braveheart,The King\'s Speech,Anora,Green Book,The Departed,No Country for Old Men,Birdman,The Shape of Water,Spotlight,12 Years a Slave,Argo,The Sound of Music,Coda,Nomadland,American Beauty,The Artist,West Side Story,Chicago,The Hurt Locker,A Beautiful Mind,Million Dollar Baby,The Godfather Part II/godfather 2,Shakespeare in Love,Crash,Lawrence of Arabia,One Flew Over the Cuckoo\'s Nest,Rain Man,Dances with Wolves,Ben-Hur,My Fair Lady,Platoon,The English Patient,Unforgiven,Annie Hall,Amadeus,Driving Miss Daisy,Gandhi,Out of Africa,Kramer vs Kramer,The Deer Hunter,One Battle After Another,Chariots of Fire,All About Eve,Rebecca,Midnight Cowboy,The French Connection,The Last Emperor,The Sting,Oliver/oliver!,Terms of Endearment,On the Waterfront,The Apartment,It Happened One Night,All Quiet on the Western Front,The Bridge on the River Kwai,Patton,An American in Paris,In the Heat of the Night,Wings,Ordinary People,Around the World in 80 Days,From Here to Eternity,Gigi,Hamlet,A Man for All Seasons,All the King\'s Men,Mutiny on the Bounty,The Greatest Show on Earth,Marty,How Green Was My Valley,Tom Jones,The Lost Weekend,Mrs Miniver,You Can\'t Take It with You,Grand Hotel,The Best Years of Our Lives,Going My Way,Gentleman\'s Agreement,The Broadway Melody,Cimarron,The Great Ziegfeld,The Life of Emile Zola,Cavalcade',
'A figure from Greek mythology':'Zeus,Poseidon,Hercules/heracles,Hades,Athena,Aphrodite,Medusa,Apollo,Ares,Hermes,Achilles,Hera,Artemis,Dionysus,Perseus,Odysseus,Persephone,Icarus,Narcissus,Prometheus,Minotaur,Theseus,Atlas,Demeter,Hephaestus,Helen/helen of troy,Pandora,Eros,Jason,Orpheus,Cerberus,Kronos/cronus,Midas,Pegasus,Oedipus,Paris,Hector,Medea,Circe,Eurydice,Sisyphus,Calypso,Nike,Pan,Hestia,Gaia,Uranus/ouranos,Cyclops/polyphemus,Penelope,Daedalus,Ariadne,Agamemnon,Hydra,Patroclus,Cassandra,Echo,Psyche,Tantalus,Rhea,Nemesis,Daphne,Arachne,Chimera,Bellerophon,Atalanta,Andromeda,Chiron,Charon,Hecate,Hypnos,Thanatos,Helios,Eris,Selene,Eos,Nyx,Adonis,Antigone,Menelaus,Ajax,Priam,Telemachus,Leda,Europa,Io,Clytemnestra,Electra,Orestes,Scylla,Charybdis,Tiresias,Asclepius,Hyperion,Oceanus,Tethys,Mnemosyne,Castor,Pollux/polydeuces,Morpheus,Leto,Metis,Minos,Phaethon,Actaeon,Niobe,Iris,Tyche,Hebe,Ganymede,Galatea,Pygmalion,Pasiphae,Briseis,Alcestis,Aeolus,Triton,Silenus,Semele,Danae,Erebus,Themis,Iapetus,Procrustes,Philoctetes,Deucalion,Pyrrha,Amphitrite,Styx,Ixion,Tityos,Hyacinthus,Marsyas,Phaedra,Hippolytus,Hippolyta',
'A shark':'Great white,Hammerhead,Tiger,Bull,Whale shark,Nurse,Megalodon,Lemon,Basking,Mako,Blue,Reef shark/blacktip reef/whitetip reef,Goblin,Leopard,Thresher,Greenland,Blacktip,Oceanic whitetip,Zebra,Wobbegong/carpet,Dogfish/spiny dogfish,Megamouth,Bonnethead,Cookiecutter,Angel,Sand tiger/ragged tooth,Catfish shark/catshark,Frilled/frill,Epaulette,Lantern/lanternshark,Horn,Port Jackson,Sandbar,Dusky,Silky,Sawshark,Porbeagle,Sixgill,Bamboo,Salmon,Spinner,Gulper,Swell,Tope/school,Helicoprion,Smoothhound,Sevengill,Galapagos,Bramble,Bigeye thresher,Bronze whaler/copper,Pyjama,Sharpnose,Milk,Kitefin,Pocket,Sleeper'.replace(',Helicoprion',''),
'A geometric shape, flat or solid':'Square,Circle,Triangle,Rectangle,Hexagon,Pentagon,Octagon,Star,Cube,Oval,Rhombus/diamond,Sphere,Trapezoid/trapezium,Cylinder,Parallelogram,Pyramid,Cone,Heptagon/septagon,Heart,Decagon,Prism/triangular prism,Nonagon/enneagon,Ellipse,Kite,Cuboid/rectangular prism,Crescent,Dodecagon,Polygon,Quadrilateral,Semicircle,Cross,Tetrahedron,Torus,Dodecahedron,Icosahedron,Octahedron,Hemisphere,Arrow,Hendecagon/undecagon,Spiral,Teardrop,Hexagram,Pentagram,Chiliagon,Equilateral triangle,Scalene triangle/scalene,Isosceles triangle/isosceles,Annulus/ring,Parabola,Helix,Sector,Icosagon,Mobius strip,Tesseract/hypercube,Frustum,Ellipsoid,Rhomboid,Lune,Reuleaux triangle,Chevron,Parallelepiped,Cuboctahedron,Lens/vesica piscis,Arbelos,Cardioid,Rhombicuboctahedron,Deltoid,Lemniscate,Stadium,Antiprism,Klein bottle,Squircle,Hyperboloid,Megagon,Heptadecagon,Superellipse,Astroid,Gomboc,Scutoid'
};

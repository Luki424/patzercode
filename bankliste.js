/* Banken in Deutschland: Bankleitzahl;Prüfzifferverfahren;Name. Quelle: Deutsche Bundesbank, Bankleitzahlendatei.
 * Nicht von Hand ändern, sondern mit "node werkzeuge/bankliste.mjs" erneuern. */
var bankliste = { quelle: "Deutsche Bundesbank", von: "2026-12-07", bis: "2027-03-07", zeilen: `
10000000;09;Bundesbank
10010010;24;Postbank Ndl der Deutsche Bank
10010123;09;Qonto Zweigniederlassung Deutschland
10010178;09;Revolut Bank, Zweigniederlassung Deutschland
10010200;09;Treezor, Berlin
10010300;09;Klarna Bank German Branch
10010424;09;Aareal Bank
10010500;09;Noelse Pay
10010700;09;Financiere des Paiements Electroniques NL Deutschland
10011001;09;N26 Bank
10012345;09;Trade Republic Bank
10014000;09;Swan Zweigniederlassung Deutschland
10014001;09;Swan Zweigniederlassung Deutschland (Geschäftsfeld)
10017997;09;Holvi Payment Services Zweigniederlassung Deutschland
10018000;09;Finom Payments Zweigniederlassung Deutschland
10019000;09;Adyen, German Branch
10020200;60;ODDO BHF
10020500;09;SozialBank
10020510;09;SozialBank
10020520;09;SozialBank
10020890;99;UniCredit Bank - HypoVereinsbank
10030400;09;ABK Allgemeine Beamten Bank
10030500;09;M.M. Warburg & Co (vormals Bankhaus Löbbecke)
10033300;09;Openbank Deutschland
10040000;13;Commerzbank, Filiale Berlin 1
10040005;13;Commerzbank, Filiale Berlin 3
10040010;09;Commerzbank, CC SP
10040048;13;Commerzbank GF-B48
10040060;09;Commerzbank Gf 160
10040061;09;Commerzbank Gf 161
10040062;09;Commerzbank CC
10040063;09;Commerzbank CC
10040085;13;Commerzbank, Gf Web-K
10045050;13;Commerzbank Service-BZ
10050000;B8;BSK 1818 - Berliner Sparkasse
10050020;B8;S-Kreditpartner, Berlin
10050500;09;LBS Landesbausparkasse NordOst
10050999;09;DekaBank
10060198;06;Pax-Bank
10061006;09;Bank für Kirche und Diakonie - KD-Bank Gf Sonder-BLZ
10070000;63;Deutsche Bank
10070024;63;Deutsche Bank
10070100;63;Deutsche Bank
10070124;63;Deutsche Bank
10070324;63;Postbank/DSL Ndl der Deutsche Bank
10070397;63;Postbank/DSL Ndl der Deutsche Bank
10070398;63;Postbank/DSL Ndl der Deutsche Bank
10070399;63;Postbank/DSL Ndl der Deutsche Bank
10070848;63;Deutsche Bank
10071324;63;Postbank/DSL Ndl der Deutsche Bank
10072324;63;Postbank/DSL Ndl der Deutsche Bank
10077777;63;norisbank
10080000;76;Commerzbank vormals Dresdner Bank Filiale Berlin I
10080005;76;Commerzbank vormals Dresdner Bank Zw A
10080006;76;Commerzbank vormals Dresdner Bank Zw B
10080055;76;Commerzbank vormals Dresdner Bank Zw 55
10080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
10080085;09;Commerzbank vormals Dresdner Bank Gf PCC DCC-ITGK 3
10080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
10080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
10080088;76;Commerzbank vormals Dresdner Bank IBLZ
10080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
10080900;76;Commerzbank vormals Dresdner Bank Filiale Berlin III
10089260;09;Commerzbank vormals Dresdner Bank ITGK
10089999;09;Commerzbank vormals Dresdner Bank ITGK 2
10090000;06;Berliner Volksbank
10090300;09;Bank für Schiffahrt (BFS) Fil d Ostfr VB Leer
10090900;91;PSD Bank Berlin-Brandenburg -alt-
10110300;09;Westend Bank
10110400;09;Investitionsbank Berlin
10110600;17;Quirin Privatbank
10110601;09;Quirin Privatbank
10120100;94;Weberbank
10130600;06;Isbank Fil Berlin
10130800;01;flatexDEGIRO Bank
10220500;00;Lloyds Bank
10220600;19;AL Sydbank Filiale Berlin
10310600;09;Tradegate Berlin
10310666;09;Tradegate, GF DIR
10320700;09;MANGOPAY German Branch
11010100;09;Solaris
11010101;09;Solaris
11010111;09;Solaris
12016836;09;KfW Berlin
12030000;00;Deutsche Kreditbank Berlin
12030030;00;Deutsche Kreditbank (Gf WP)
12030900;10;Merck Finck A Quintet Private Bank
12040000;13;Commerzbank Filiale Berlin 2
12050555;09;ZVA Norddeutsche Landesbank Gf SA
12060000;09;DZ BANK
12070000;63;Deutsche Bank
12070024;63;Deutsche Bank
12070070;09;Deutsche Bank
12070088;09;Deutsche Bank
12070400;63;Postbank/DSL Ndl der Deutsche Bank
12070424;63;Postbank/DSL Ndl der Deutsche Bank
12080000;76;Commerzbank vormals Dresdner Bank Filiale Berlin II
12096597;A8;Sparda-Bank Berlin
13000000;09;Bundesbank
13040000;13;Commerzbank
13050000;20;Ostseesparkasse Rostock
13051042;C0;Sparkasse Vorpommern auf Rügen
13061008;32;Volksbank Wolgast -alt-
13061078;32;Volks- und Raiffeisenbank
13061088;32;Raiffeisenbank Wismar -alt-
13061128;32;Raiffeisenbank
13070000;63;Deutsche Bank
13070024;63;Deutsche Bank
13070405;63;Postbank/DSL Ndl der Deutsche Bank
13070424;63;Postbank/DSL Ndl der Deutsche Bank
13080000;76;Commerzbank vormals Dresdner Bank
13090000;32;Rostocker Volks- und Raiffeisenbank -alt-
13091054;32;Volksbank Vorpommern
13091084;06;Volksbank Wismar -alt-
14040000;13;Commerzbank
14051000;20;Sparkasse Mecklenburg-Nordwest
14051362;20;Sparkasse Parchim-Lübz
14051462;C0;Sparkasse Schwerin -alt-
14052000;20;Sparkasse Mecklenburg-Schwerin
14061308;32;VR Bank Mecklenburg
14061438;32;Raiffeisen-Volksbank -alt-
14080000;76;Commerzbank vormals Dresdner Bank
14080011;76;Commerzbank vormals Dresdner Bank Zw W
14091464;32;VR-Bank -alt-
15000000;09;Bundesbank
15040068;13;Commerzbank
15050100;20;Müritz-Sparkasse
15050200;20;Sparkasse Neubrandenburg-Demmin
15050400;20;Sparkasse Uecker-Randow
15050500;20;Sparkasse Vorpommern
15051732;C0;Sparkasse Mecklenburg-Strelitz
15061618;32;Raiffeisenbank Mecklenburger Seenplatte
15061638;32;Volksbank Vorpommern -alt-
15061698;32;Raiffeisenbank Malchin -alt-
15080000;76;Commerzbank vormals Dresdner Bank
15091674;06;Volksbank Demmin
15091704;06;VR-Bank Uckermark-Randow
16010300;09;Investitionsbank des Landes Brandenburg
16020086;99;UniCredit Bank - HypoVereinsbank
16040000;13;Commerzbank
16050000;20;Mittelbrandenburgische Sparkasse in Potsdam
16050101;20;Sparkasse Prignitz
16050202;20;Sparkasse Ostprignitz-Ruppin
16050500;09;LBS Landesbausparkasse NordOst
16060122;32;Volks- und Raiffeisenbank Prignitz
16061938;32;Raiffeisenbank Ostprignitz-Ruppin
16062008;28;VR-Bank Fläming-Elsterland
16062073;32;Brandenburger Bank
16080000;76;Commerzbank vormals Dresdner Bank
16091994;32;Volksbank Rathenow
17020086;99;UniCredit Bank - HypoVereinsbank
17040000;13;Commerzbank
17052000;20;Sparkasse Barnim
17052302;C0;Stadtsparkasse Schwedt
17054040;20;Kreissparkasse Märkisch-Oderland
17055050;20;Sparkasse Oder-Spree
17056060;20;Sparkasse Uckermark
17062428;32;Raiffeisenbank-Volksbank Oder-Spree
17080000;76;Commerzbank vormals Dresdner Bank
17092404;32;VR Bank Fürstenwalde Seelow Wriezen
18020086;99;UniCredit Bank - HypoVereinsbank
18040000;13;Commerzbank
18050000;20;Sparkasse Spree-Neiße
18051000;20;Sparkasse Elbe-Elster
18055000;20;Sparkasse Niederlausitz
18062678;32;VR Bank Lausitz
18062758;32;VR Bank Forst -alt-
18080000;76;Commerzbank vormals Dresdner Bank
18092684;32;Spreewaldbank
18092744;32;Volksbank Spree-Neiße
20000000;09;Bundesbank
20010020;24;Postbank Ndl der Deutsche Bank
20010424;09;Aareal Bank ehem. Filiale Hamburg
20020200;09;Skandinaviska Enskilda Banken (publ) Hamburg Branch
20020500;09;Jyske Bank Fil Hamburg
20020900;09;Signal Iduna Bauspar
20030000;68;UniCredit Bank - HypoVereinsbank
20030133;10;Ascory Bank
20030300;09;DONNER & REUSCHEL
20030301;09;Donner + Reuschel GF NL LUX
20030400;09;Marcard, Stein & Co Bankiers
20030600;19;AL Sydbank Fil Hamburg
20030700;10;Merck Finck A Quintet Private Bank
20040000;13;Commerzbank
20040005;13;Commerzbank, Filiale Hamburg 2
20040020;09;Commerzbank, CC SP
20040040;13;Commerzbank GF RME
20040048;13;Commerzbank GF-H48
20040050;13;Commerzbank GF COC
20040060;09;Commerzbank Gf 260
20040061;09;Commerzbank Gf 261
20040062;09;Commerzbank CC
20040063;09;Commerzbank CC
20041111;13;Commerzbank - GF comdirect
20041133;13;Commerzbank - GF comdirect
20041144;13;Commerzbank - GF comdirect
20041155;13;Commerzbank - GF comdirect
20041166;13;Commerzbank - GF comdirect
20041177;13;Commerzbank - GF comdirect
20041188;13;Commerzbank - GF comdirect
20041199;13;Commerzbank - GF comdirect
20050550;00;Hamburger Sparkasse
20060000;09;DZ BANK
20069111;32;Norderstedter Bank -alt-
20069125;33;Kaltenkirchener Bank -alt-
20069130;32;Raiffeisenbank -alt-
20069144;33;Raiffeisenbank
20069177;32;Raiffeisenbank
20069232;33;Raiffeisenbank -alt-
20069641;33;Raiffeisenbank Owschlag
20069780;28;Volksbank Ahlerstedt
20069782;28;Volksbank Geest
20069786;28;Volksbank Kehdingen Zndl. der Ostfriesischen Volksbank
20069800;28;Spar- und Kreditbank
20069812;28;Volksbank Fredenbeck
20069815;28;Volksbank
20069861;33;Raiffeisenbank -alt-
20069882;33;Raiffeisenbank Travemünde -alt-
20069965;28;Volksbank Winsener Marsch
20069989;28;Volksbank Wulfsen -alt-
20070000;63;Deutsche Bank
20070024;63;Deutsche Bank
20070404;63;Postbank/DSL Ndl der Deutsche Bank
20070424;63;Postbank/DSL Ndl der Deutsche Bank
20080000;76;Commerzbank vormals Dresdner Bank
20080055;76;Commerzbank vormals Dresdner Bank Zw 55
20080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
20080085;09;Commerzbank vormals Dresdner Bank Gf PCC DCC-ITGK 2
20080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 3
20080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
20080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
20080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
20080091;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 7
20080092;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 8
20080093;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 9
20080094;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 10
20080095;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 11
20089200;09;Commerzbank vormals Dresdner Bank ITGK
20090400;09;DZ HYP
20090700;50;Edekabank
20090745;50;EBANK Gf Cash
20090900;91;PSD Bank Nord
20110022;09;Postbank Ndl der Deutsche Bank
20110700;09;MUFG Bank (Europe) Germany Branch
20110800;09;Bank of China Fil Hamburg
20120000;00;Joh. Berenberg, Gossler & Co
20120100;09;M.M. Warburg & CO
20120200;60;ODDO BHF
20120400;E0;start:bausparkasse
20120520;09;SozialBank
20120600;09;Goyer & Göppel
20120700;16;Hanseatic Bank
20130400;00;GRENKE BANK
20130600;09;BAWAG Niederlassung Deutschland
20133300;09;Openbank Deutschland
20190003;10;Hamburger Volksbank
20190077;10;Hamburger Volksbank (Gf GAA)
20190109;48;Volksbank Raiffeisenbank
20190206;10;Volksbank Hamburg Ost-West -alt-
20190301;10;Vierländer Volksbank -alt-
20190800;28;MKB Mittelstandskreditbank
20210200;19;Bank Melli Iran
20210300;09;Bank Saderat Iran
20220100;09;DNB Bank ASA - Filiale Deutschland
20220800;09;Banking Circle - German Branch
20230300;09;Otto M. Schröder Bank
20230600;06;Isbank Filiale Berlin
20230800;09;Sutor Bank
20310300;09;Europäisch-Iranische Handelsbank
20690500;09;Sparda-Bank Hamburg
20730001;09;UniCredit Bank - HVB Settlement EAC01
20730002;09;UniCredit Bank - HVB Settlement EAC02
20730003;09;UniCredit Bank - HVB Settlement EAC03
20730004;09;UniCredit Bank - HVB Settlement EAC04
20730005;09;UniCredit Bank - HVB Settlement EAC05
20730006;09;UniCredit Bank - HVB Settlement EAC06
20730007;09;UniCredit Bank - HVB Settlement EAC07
20730008;09;UniCredit Bank - HVB Settlement EAC08
20730009;09;UniCredit Bank - HVB Settlement EAC09
20730010;09;UniCredit Bank - HVB Settlement EAC10
20730011;09;UniCredit Bank - HVB Settlement EAC11
20730012;09;UniCredit Bank - HVB Settlement EAC12
20730013;09;UniCredit Bank - HVB Settlement EAC13
20730014;09;UniCredit Bank - HVB Settlement EAC14
20730015;09;UniCredit Bank - HVB Settlement EAC15
20730016;09;UniCredit Bank - HVB Settlement EAC16
20730017;09;UniCredit Bank - HVB Settlement EAC17
20730018;09;UniCredit Bank - HVB Settlement EAC18
20730019;09;UniCredit Bank - HVB Settlement EAC19
20730020;09;UniCredit Bank - HVB Settlement EAC20
20730021;09;UniCredit Bank - HVB Settlement EAC21
20730022;09;UniCredit Bank - HVB Settlement EAC22
20730023;99;UniCredit Bank - HVB Settlement EAC23
20730024;09;UniCredit Bank - HVB Settlement EAC24
20730025;09;UniCredit Bank - HVB Settlement EAC25
20730026;09;UniCredit Bank - HVB Settlement EAC26
20730027;09;UniCredit Bank - HVB Settlement EAC27
20730028;09;UniCredit Bank - HVB Settlement EAC28
20730029;09;UniCredit Bank - HVB Settlement EAC29
20730030;09;UniCredit Bank - HVB Settlement EAC30
20730031;09;UniCredit Bank - HVB Settlement EAC31
20730032;09;UniCredit Bank - HVB Settlement EAC32
20730033;09;UniCredit Bank - HVB Settlement EAC33
20730034;09;UniCredit Bank - HVB Settlement EAC34
20730035;09;UniCredit Bank - HVB Settlement EAC35
20730036;09;UniCredit Bank - HVB Settlement EAC36
20730037;09;UniCredit Bank - HVB Settlement EAC37
20730038;09;UniCredit Bank - HVB Settlement EAC38
20730039;09;UniCredit Bank - HVB Settlement EAC39
20730040;09;UniCredit Bank - HVB Settlement EAC40
20730041;09;UniCredit Bank - HVB Settlement EAC41
20730042;09;UniCredit Bank - HVB Settlement EAC42
20730043;09;UniCredit Bank - HVB Settlement EAC43
20730044;09;UniCredit Bank - HVB Settlement EAC44
20730045;09;UniCredit Bank - HVB Settlement EAC45
20730046;09;UniCredit Bank - HVB Settlement EAC46
20730047;09;UniCredit Bank - HVB Settlement EAC47
20730048;09;UniCredit Bank - HVB Settlement EAC48
20730049;09;UniCredit Bank - HVB Settlement EAC49
20730050;09;UniCredit Bank - HVB Settlement EAC50
20730052;09;UniCredit Bank - HVB Settlement EAC52
20730055;09;UniCredit Bank - HVB Settlement EAC55
20730056;09;UniCredit Bank - HVB Settlement EAC56
20730057;09;UniCredit Bank - HVB Settlement EAC57
20730058;09;UniCredit Bank - HVB Settlement EAC58
20730059;09;UniCredit Bank - HVB Settlement EAC59
20730060;09;UniCredit Bank - HVB Settlement EAC60
20730061;09;UniCredit Bank - HVB Settlement EAC61
20730062;09;UniCredit Bank - HVB Settlement EAC62
20730063;09;UniCredit Bank - HVB Settlement EAC63
20730064;09;UniCredit Bank - HVB Settlement EAC64
20730065;09;UniCredit Bank - HVB Settlement EAC65
20730066;09;UniCredit Bank - HVB Settlement EAC66
20730067;09;UniCredit Bank - HVB Settlement EAC67
20730068;09;UniCredit Bank - HVB Settlement EAC68
20730069;09;UniCredit Bank - HVB Settlement EAC69
20730070;09;UniCredit Bank - HVB Settlement EAC70
20730071;09;UniCredit Bank - HVB Settlement EAC71
20730072;09;UniCredit Bank - HVB Settlement EAC72
20730073;09;UniCredit Bank - HVB Settlement EAC73
20730074;09;UniCredit Bank - HVB Settlement EAC74
20730075;09;UniCredit Bank - HVB Settlement EAC75
20730076;09;UniCredit Bank - HVB Settlement EAC76
20730077;09;UniCredit Bank - HVB Settlement EAC77
20730078;09;UniCredit Bank - HVB Settlement EAC78
20730079;09;UniCredit Bank - HVB Settlement EAC79
20730080;09;UniCredit Bank - HVB Settlement EAC80
20730081;09;UniCredit Bank - HVB Settlement EAC81
20730082;09;UniCredit Bank - HVB Settlement EAC82
20730083;09;UniCredit Bank - HVB Settlement EAC83
20730084;09;UniCredit Bank - HVB Settlement EAC84
20730085;09;UniCredit Bank - HVB Settlement EAC85
20730086;09;UniCredit Bank - HVB Settlement EAC86
20730087;09;UniCredit Bank - HVB Settlement EAC87
20730088;09;UniCredit Bank - HVB Settlement EAC88
20730089;09;UniCredit Bank - HVB Settlement EAC89
20730090;09;UniCredit Bank - HVB Settlement EAC90
20730091;09;UniCredit Bank - HVB Settlement EAC91
20730092;09;UniCredit Bank - HVB Settlement EAC92
20730093;09;UniCredit Bank - HVB Settlement EAC93
20730094;09;UniCredit Bank - HVB Settlement EAC94
20730095;09;UniCredit Bank - HVB Settlement EAC95
20730096;09;UniCredit Bank - HVB Settlement EAC96
20730097;09;UniCredit Bank - HVB Settlement EAC97
20730098;09;UniCredit Bank - HVB Settlement EAC98
20730099;09;UniCredit Bank - HVB Settlement EAC99
20750000;00;Sparkasse Harburg-Buxtehude
21020600;19;AL Sydbank Filiale Kiel
21040010;13;Commerzbank
21042076;13;Commerzbank
21050000;C5;Hamburg Commercial Bank
21050055;09;Hamburg Commercial Bank, Gf Hamburg Direct Bank
21050170;74;Förde Sparkasse
21051275;A2;Bordesholmer Sparkasse
21051580;00;Sparkasse Kreis Plön -alt-
21052090;00;Sparkasse Eckernförde -alt-
21070020;63;Deutsche Bank
21070024;63;Deutsche Bank
21080050;76;Commerzbank vormals Dresdner Bank
21089201;09;Commerzbank vormals Dresdner Bank ITGK
21090007;10;Kieler Volksbank
21090099;10;Kieler Volksbank (Gf GAA)
21090900;91;PSD Bank Kiel -alt-
21092023;48;Eckernförder Bank Volksbank-Raiffeisenbank
21240040;13;Commerzbank
21241540;13;Commerzbank
21270020;63;Deutsche Bank
21270024;63;Deutsche Bank
21280002;76;Commerzbank vormals Dresdner Bank
21290016;48;VR Bank Neumünster -alt-
21340010;13;Commerzbank
21352240;A7;Sparkasse Holstein
21390008;32;VR Bank zwischen den Meeren
21392218;33;Volksbank Eutin Raiffeisenbank
21440045;13;Commerzbank
21450000;C2;Sparkasse Mittelholstein
21451205;00;Sparkasse Büdelsdorf -alt-
21452030;A2;Sparkasse Hohenwestedt -alt-
21463603;32;Volksbank-Raiffeisenbank im Kreis Rendsburg -alt-
21464671;33;Raiffeisenbank
21480003;76;Commerzbank vormals Dresdner Bank
21510600;19;AL Sydbank Filiale Flensburg
21520100;06;Union-Bank Flensburg
21540060;13;Commerzbank
21565316;33;Raiffeisenbank -alt-
21570011;63;Deutsche Bank
21570024;63;Deutsche Bank
21570202;63;Postbank/DSL Ndl der Deutsche Bank
21570224;63;Postbank/DSL Ndl der Deutsche Bank
21580000;76;Commerzbank vormals Dresdner Bank
21661719;32;VR Bank Flensburg-Schleswig -alt-
21690020;32;VR Bank Schleswig-Mittelholstein -alt-
21740043;13;Commerzbank
21741674;13;Commerzbank
21741825;13;Commerzbank
21750000;C8;Nord-Ostsee Sparkasse
21751230;00;Spar- und Leihkasse zu Bredstedt -alt-
21762550;32;VR Bank Schleswig-Holstein Mitte
21763542;32;VR Bank Nord
21770011;63;Deutsche Bank
21770024;63;Deutsche Bank
21791805;33;Sylter Bank
21791906;32;Vereinigte VR Bank
21840078;13;Commerzbank
21841328;13;Commerzbank
21852310;09;Sparkasse Hennstedt-Wesselburen -alt-
21860418;32;Raiffeisenbank Heide -alt-
21890022;32;Dithmarscher Volks- und Raiffeisenbank
22140028;13;Commerzbank
22141028;13;Commerzbank
22141428;13;Commerzbank
22141628;13;Commerzbank
22150000;A2;Sparkasse Elmshorn
22151730;D6;Stadtsparkasse Wedel
22163114;33;Raiffeisenbank Elbmarsch
22180000;76;Commerzbank vormals Dresdner Bank
22181400;76;Commerzbank vormals Dresdner Bank
22190030;48;Volksbank Elmshorn -alt-
22191405;48;VR Bank in Holstein
22240073;13;Commerzbank
22250020;A2;Sparkasse Westholstein
22280000;76;Commerzbank vormals Dresdner Bank
22290031;10;VR Itzehoe Norderstedt Hohenwestedt -alt-
23040022;13;Commerzbank
23050101;00;Sparkasse zu Lübeck
23051030;A2;Sparkasse Südholstein
23052750;A2;Kreissparkasse Herzogtum Lauenburg
23061220;32;Raiffeisenbank Leezen
23062124;33;Raiffeisenbank -alt-
23063129;33;Raiffeisenbank
23064107;32;Raiffeisenbank -alt-
23070203;63;Postbank/DSL Ndl der Deutsche Bank
23070224;63;Postbank/DSL Ndl der Deutsche Bank
23070700;63;Deutsche Bank
23070710;63;Deutsche Bank
23080040;76;Commerzbank vormals Dresdner Bank
23089201;09;Commerzbank vormals Dresdner Bank ITGK
23090142;10;Volksbank Lübeck
24040000;13;Commerzbank
24050110;00;Sparkasse Lüneburg
24060300;28;Volksbank Lüneburger Heide
24061392;28;Volksbank Bleckede-Dahlenburg -alt-
24070024;63;Deutsche Bank
24070075;63;Deutsche Bank
24070324;63;Postbank/DSL Ndl der Deutsche Bank
24070368;63;Postbank/DSL Ndl der Deutsche Bank
24080000;76;Commerzbank vormals Dresdner Bank
24090041;28;Volksbank Lüneburg -alt-
24121000;09;Ritterschaftliches Kreditinstitut Stade
24140041;13;Commerzbank
24150001;00;Stadtsparkasse Cuxhaven
24151005;00;Sparkasse Stade-Altes Land
24151116;00;Kreissparkasse Stade
24151235;00;Sparkasse Rotenburg Osterholz
24161594;28;Zevener Volksbank -alt-
24162898;28;Spar- u Darlehnskasse Börde Lamstedt-Hechthausen
24180000;76;Commerzbank vormals Dresdner Bank
24180001;76;Commerzbank vormals Dresdner Bank
24191015;28;Volksbank Stade-Cuxhaven
25000000;09;Bundesbank
25010030;24;Postbank Ndl der Deutsche Bank
25010424;09;Aareal Bank ehem. Filiale Hannover
25010600;01;NORD/LB vormals Deutsche Hypothekenbank
25010900;28;Calenberger Kreditverein
25020200;60;ODDO BHF
25020600;41;Openbank Deutschland
25040060;09;Commerzbank CC
25040061;09;Commerzbank CC
25040066;13;Commerzbank
25050000;27;Norddeutsche Landesbank Girozentrale
25050055;09;ZVA Norddeutsche Landesbank SH
25050066;09;ZVA Norddeutsche Landesbank Gf MV
25050180;A3;Sparkasse Hannover
25050299;A3;Kreissparkasse Hannover -alt-
25055500;09;LBS Landesbausparkasse NordWest
25060000;09;DZ BANK
25060180;09;M.M. Warburg & Co (vormals Bankhaus Hallbaum)
25069168;28;Volks- und Raiffeisenbank Leinebergland -alt-
25069262;28;Raiffeisen-Volksbank Neustadt
25069270;28;Volksbank Aller-Oker
25069503;28;Volksbank Diepholz-Barnstorf -alt-
25070024;63;Deutsche Bank
25070066;63;Deutsche Bank
25070070;63;Deutsche Bank
25070077;63;Deutsche Bank
25070084;63;Deutsche Bank
25070086;63;Deutsche Bank
25070324;63;Postbank/DSL Ndl der Deutsche Bank
25070370;63;Postbank/DSL Ndl der Deutsche Bank
25080020;76;Commerzbank vormals Dresdner Bank
25080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
25089220;09;Commerzbank vormals Dresdner Bank ITGK
25090300;28;Bank für Schiffahrt (BFS) Fil d Ostfr VB Leer
25090500;09;Sparda-Bank Hannover
25090900;91;PSD Bank -alt-
25120510;09;SozialBank
25151270;00;Stadtsparkasse Barsinghausen
25151371;00;Stadtsparkasse Burgdorf -alt-
25152375;00;Kreissparkasse Fallingbostel in Walsrode
25152490;00;Stadtsparkasse Wunstorf -alt-
25190001;28;Hannoversche Volksbank
25190088;28;Hannoversche Volksbank GS nur für GAA
25193331;28;Volksbank
25250001;00;Kreissparkasse Peine -alt-
25260010;28;Volksbank Peine -alt-
25410200;09;BHW Bausparkasse
25440047;13;Commerzbank
25450001;00;Stadtsparkasse Hameln -alt-
25450110;00;Sparkasse Hameln-Weserbergland
25451345;00;Stadtsparkasse Bad Pyrmont
25462160;28;Volksbank Hameln-Stadthagen
25462680;28;Volksbank im Wesertal
25470024;63;Deutsche Bank
25470073;63;Deutsche Bank
25471024;63;Deutsche Bank
25471073;63;Deutsche Bank
25480021;76;Commerzbank vormals Dresdner Bank
25491273;28;Volksbank Aerzen -alt-
25541426;13;Commerzbank
25551480;00;Sparkasse Schaumburg
25591413;28;Volksbank in Schaumburg und Nienburg
25621327;61;Oldenburgische Landesbank AG
25641302;13;Commerzbank
25650106;00;Sparkasse Nienburg
25651325;00;Kreissparkasse Grafschaft Diepholz -alt-
25662540;28;Volksbank -alt-
25663584;28;Volksbank Aller-Weser -alt-
25690009;28;Volksbank Nienburg -alt-
25691633;28;Volksbank Niedersachsen-Mitte
25691699;28;Volksbank Niedersachsen-Mitte (Gf GAA)
25740061;13;Commerzbank
25750001;00;Sparkasse Celle -alt-
25761894;28;Volksbank Wittingen-Klötze -alt-
25770024;63;Deutsche Bank
25770069;63;Deutsche Bank
25780022;76;Commerzbank vormals Dresdner Bank
25791516;28;Volksbank Hankensbüttel-Wahrenholz -alt-
25791635;28;Volksbank Südheide - Isenhagener Land - Altmark
25840048;13;Commerzbank
25841403;13;Commerzbank
25841708;13;Commerzbank
25850110;00;Sparkasse Uelzen Lüchow-Dannenberg
25851660;00;Kreissparkasse Soltau
25861990;28;Volksbank Clenze-Hitzacker -alt-
25862292;28;Volksbank Uelzen-Salzwedel
25863489;28;VR PLUS Altmark-Wendland
25891636;28;Volksbank Lüneburger Heide -alt-
25940033;13;Commerzbank
25950001;B1;Stadtsparkasse Hildesheim -alt-
25950130;B1;Sparkasse Hildesheim Goslar Peine
25970024;63;Deutsche Bank
25970074;63;Deutsche Bank
25971024;63;Deutsche Bank
25971071;63;Deutsche Bank
25980027;76;Commerzbank vormals Dresdner Bank
25990011;28;Volksbank Hildesheim
25991528;28;Volksbank Hildesheimer Börde -alt-
26000000;09;Bundesbank
26040030;13;Commerzbank
26050001;00;Sparkasse Göttingen
26051260;00;Sparkasse Duderstadt
26061291;48;Volksbank Mitte -alt-
26061556;28;Volksbank
26062433;32;VR-Bank in Südniedersachsen
26070024;63;Deutsche Bank
26070072;63;Deutsche Bank
26080024;76;Commerzbank vormals Dresdner Bank
26090050;28;Volksbank Göttingen -alt-
26240039;13;Commerzbank
26250001;00;Kreis-Sparkasse Northeim
26251425;00;Sparkasse Einbeck
26261492;28;Volksbank Einbeck -alt-
26261693;28;Volksbank Solling
26271424;63;Deutsche Bank
26271471;63;Deutsche Bank
26280020;76;Commerzbank vormals Dresdner Bank
26281420;76;Commerzbank vormals Dresdner Bank
26340056;13;Commerzbank
26341072;13;Commerzbank
26351015;00;Sparkasse Osterode am Harz
26351445;00;Stadtsparkasse Bad Sachsa -alt-
26500000;09;Bundesbank
26520017;61;Oldenburgische Landesbank AG
26521703;61;Oldenburgische Landesbank AG
26522319;61;Oldenburgische Landesbank AG
26540070;13;Commerzbank
26550105;00;Sparkasse Osnabrück
26551540;00;Kreissparkasse Bersenbrück
26552286;00;Kreissparkasse Melle
26562490;28;Volksbank Bad Laer-Borgloh-Hilter-Melle
26563960;28;Volksbank Bramgau-Wittlage -alt-
26565928;28;Volksbank Düte-Ems
26566939;28;Volksbank Osnabrücker Nordland -alt-
26567943;28;VR-Bank Osnabrücker Nordland
26570024;63;Deutsche Bank
26570090;63;Deutsche Bank
26580070;76;Commerzbank vormals Dresdner Bank
26589210;09;Commerzbank vormals Dresdner Bank ITGK
26590025;28;Vereinigte Volksbank Bramgau Osnabrück Wittlage
26620010;61;Oldenburgische Landesbank AG
26621413;61;Oldenburgische Landesbank AG
26640049;13;Commerzbank
26650001;00;Sparkasse Emsland
26660060;28;Emsländische Volksbank
26661380;28;Volksbank Haselünne
26661494;28;Emsländische Volksbank Meppen -alt-
26662932;28;Volksbank -alt-
26691213;28;Volksbank Haren Fil d Ostfriesischen VB
26720028;61;Oldenburgische Landesbank AG
26740044;13;Commerzbank
26750001;00;Kreissparkasse Grafschaft Bentheim zu Nordhorn
26760005;28;Raiffeisen- und Volksbank Nordhorn -alt-
26770024;63;Deutsche Bank
26770095;63;Deutsche Bank
26840032;13;Commerzbank
26850001;00;Sparkasse Goslar/Harz -alt-
26851410;00;Kreissparkasse Clausthal-Zellerfeld -alt-
26851620;22;Sparkasse Salzgitter -alt-
26870024;63;Deutsche Bank
26870032;63;Deutsche Bank
26880063;76;Commerzbank vormals Dresdner Bank
26890019;28;Volksbank Nordharz
26891484;28;Volksbank im Harz
26941053;13;Commerzbank Wolfsburg
26951311;00;Sparkasse Celle-Gifhorn-Wolfsburg
26971024;63;Deutsche Bank
26971038;63;Deutsche Bank
26981062;76;Commerzbank vormals Dresdner Bank
26989221;09;Commerzbank vormals Dresdner Bank ITGK
26991066;50;Volksbank BRAWO
27020000;D8;Volkswagen Bank
27020001;D8;Audi Bank Zndl d Volkswagen Bank
27020003;D8;Skoda Bank
27020004;D8;AutoEuropa Bank
27020800;D8;Seat Bank Zndl d Volkswagen Bank
27032500;09;Bankhaus C. L. Seeliger
27040080;13;Commerzbank
27062290;28;Volksbank Börßum-Hornburg
27070024;63;Deutsche Bank
27070030;63;Deutsche Bank
27070031;63;Deutsche Bank
27070034;63;Deutsche Bank
27070041;63;Deutsche Bank
27070042;63;Deutsche Bank
27070043;63;Deutsche Bank
27070079;63;Deutsche Bank
27070324;63;Postbank/DSL Ndl der Deutsche Bank
27070369;63;Postbank/DSL Ndl der Deutsche Bank
27072524;63;Deutsche Bank
27072537;63;Deutsche Bank
27072724;63;Deutsche Bank
27072736;63;Deutsche Bank
27080060;76;Commerzbank vormals Dresdner Bank
27089221;09;Commerzbank vormals Dresdner Bank ITGK
27090900;91;PSD Bank
27092555;28;Volksbank
27131300;32;Bankhaus Rautenschlein
27240004;13;Commerzbank
27290087;47;Volksbank Weserbergland -alt-
27893359;48;Volksbank Braunlage
27893760;28;Volksbank
28000000;09;Bundesbank
28020050;61;Oldenburgische Landesbank AG
28021002;61;Oldenburgische Landesbank AG
28021301;61;Oldenburgische Landesbank AG
28021504;61;Oldenburgische Landesbank AG
28021623;61;Oldenburgische Landesbank AG
28021705;61;Oldenburgische Landesbank AG
28021906;61;Oldenburgische Landesbank AG
28022015;61;Oldenburgische Landesbank AG
28022412;61;Oldenburgische Landesbank AG
28022511;61;Oldenburgische Landesbank AG
28022620;61;Oldenburgische Landesbank AG
28022822;61;Oldenburgische Landesbank AG
28023224;61;Oldenburgische Landesbank AG
28023325;61;Oldenburgische Landesbank AG
28030300;09;Oldenburgische Landesbank AG (vormals W. Fortmann & Söhne)
28040046;13;Commerzbank
28042865;13;Commerzbank
28050100;00;Landessparkasse zu Oldenburg
28060228;28;Raiffeisenbank Oldenburg -alt-
28061410;28;Raiffeisenbank Wesermarsch-Süd
28061501;28;VR-Bank in Südoldenburg
28061679;28;Volksbank Dammer Berge
28061822;28;Oldenburger Volksbank
28062165;28;Raiffeisenbank Rastede
28062249;28;Vereinigte Volksbank
28062299;28;Vereinigte Volksbank GAA
28062560;28;Volksbank Lohne-Dinklage-Steinfeld-Mühlen
28062740;28;Volksbank Bookholzberg-Lemwerder -alt-
28062913;28;Volksbank Bösel -alt-
28063253;28;Volksbank Westerstede
28063526;28;Volksbank  Emstek Essen Cappeln
28063607;28;Volksbank Bakum -alt-
28064179;28;Volksbank Vechta
28064241;28;Raiffeisen-Volksbank Varel-Nordenham
28065061;28;Volksbank Löningen
28065108;28;VR-Bank Dinklage-Steinfeld -alt-
28065286;28;Raiffeisenbank Scharrel
28066103;28;Volksbank Visbek
28066214;28;Volksbank Oldenburg-Land Delmenhorst
28066620;28;Volksbank
28067068;28;Volksbank Neuenkirchen-Vörden -alt-
28067170;28;Volksbank Delmenhorst Schierbrok -alt-
28067257;28;Volksbank Lastrup
28068218;28;Raiffeisenbank Butjadingen-Abbehausen -alt-
28069052;28;Raiffeisenbank Strücklingen-Idafehn
28069092;28;VR Bank Oldenburg Land West -alt-
28069109;28;Volksbank Emstek -alt-
28069128;28;Raiffeisenbank Garrel -alt-
28069138;28;VR Bank Oldenburg Land West -alt-
28069293;28;Volksbank Obergrafschaft -alt-
28069381;28;Hümmlinger Volksbank
28069706;28;Volksbank Nordhümmling
28069755;28;Raiffeisenbank Oldersum
28069773;28;Raiffeisenbank Wiesedermeer-Wiesede-Marcardsm
28069878;28;Raiffeisenbank Ems-Vechte
28069926;28;Volksbank Niedergrafschaft
28069935;28;Raiffeisenbank Lorup
28069956;28;Grafschafter Volksbank
28069991;28;Volksbank Emstal
28069994;28;Volksbank Süd-Emsland
28070024;63;Deutsche Bank
28070057;63;Deutsche Bank
28220026;61;Oldenburgische Landesbank AG
28222208;61;Oldenburgische Landesbank AG
28222621;61;Oldenburgische Landesbank AG
28240023;13;Commerzbank
28250110;00;Sparkasse Wilhelmshaven
28252760;00;Kreissparkasse Wittmund
28262254;10;Volksbank Jever -alt-
28262673;28;Volksbank Jade-Weser
28270024;63;Deutsche Bank
28270056;63;Deutsche Bank
28280012;76;Commerzbank vormals Dresdner Bank
28290063;00;Volksbank Wilhelmshaven
28291551;28;Volksbank Esens -alt-
28320014;61;Oldenburgische Landesbank AG
28321816;61;Oldenburgische Landesbank AG
28350000;00;Sparkasse Aurich-Norden
28361592;28;Raiffeisen-Volksbank Fresena
28420007;61;Oldenburgische Landesbank AG
28421030;61;Oldenburgische Landesbank AG
28440037;13;Commerzbank
28450000;00;Sparkasse Emden
28470024;63;Deutsche Bank
28470091;63;Deutsche Bank
28520009;61;Oldenburgische Landesbank AG
28521518;61;Oldenburgische Landesbank AG
28540034;13;Commerzbank
28550000;00;Sparkasse LeerWittmund
28562297;28;Raiffeisen-Volksbank
28562716;28;Raiffeisenbank Flachsmeer
28562863;28;Raiffeisenbank Moormerland
28563749;28;Fehntjer VR Bank
28570024;63;Deutsche Bank
28570092;63;Deutsche Bank
28590075;28;Ostfriesische Volksbank Leer
28591579;28;Volksbank Papenburg Fil d. Ostfries. VB Leer
28591654;28;Volksbank Westrhauderfehn -alt-
29020000;09;Bankhaus Neelmeyer
29030400;09;M.M. Warburg & Co (vormals Bankhaus Carl F. Plump & CO)
29040060;09;Commerzbank CC
29040061;09;Commerzbank CC
29040090;13;Commerzbank
29050000;29;Norddeutsche Landesbank - Girozentrale -
29050101;00;Sparkasse Bremen
29070024;63;Deutsche Bank
29070050;63;Deutsche Bank
29070051;63;Deutsche Bank
29070052;63;Deutsche Bank
29070058;63;Deutsche Bank
29070059;63;Deutsche Bank
29070324;63;Postbank/DSL Ndl der Deutsche Bank
29070367;63;Postbank/DSL Ndl der Deutsche Bank
29080010;76;Commerzbank vormals Bremer Bank (Dresdner Bank)
29089210;09;Commerzbank vormals Bremer Bank (Dresdner Bank) ITGK
29090900;91;PSD Bank Nord
29121731;61;Oldenburgische Landesbank AG
29151700;00;Kreissparkasse Diepholz
29152300;00;Kreissparkasse Osterholz -alt-
29152550;00;Zweckverbandssparkasse Scheeßel
29152670;00;Kreissparkasse Verden
29162394;28;Volksbank
29162453;28;Volksbank Schwanewede
29162697;28;Volksbank Aller-Weser -alt-
29165545;28;Volksbank Oyten
29165681;28;Volksbank Sottrum -alt-
29166568;28;Volksbank
29167624;28;Volksbank Syke -alt-
29172624;63;Deutsche Bank
29172655;63;Deutsche Bank
29190024;28;Bremische Volksbank Weser-Wümme
29190330;28;Volksbank Bremen-Nord
29190399;28;Volksbank Bremen-Nord (Gf GAA)
29240024;13;Commerzbank
29250000;10;Weser-Elbe Sparkasse
29250150;10;Kreissparkasse Wesermünde-Hadeln -alt-
29262722;28;Volksbank Geeste-Nord
29265747;28;Volksbank im Elbe-Weser-Dreieck
29280011;76;Commerzbank vormals Dresdner Bank
29290034;28;Volksbank Bremerhaven-Wesermünde -alt-
30000000;09;Bundesbank eh Düsseldorf
30010400;09;IKB Deutsche Industriebank
30010444;09;IKB Privatkunden - IKB Deutsche Industriebank
30010700;09;MUFG Bank (Europe) Germany Branch
30013300;09;EburyPartners Belgium, Zweigniederlassung Deutschland
30020500;60;ODDO BHF
30020700;09;Mizuho Bank Europe, Frankfurt Branch
30020900;57;TARGOBANK
30022000;08;NRW.BANK
30030100;56;S Broker Wiesbaden
30030500;05;Bank11direkt
30030600;06;ETRIS Bank
30030880;56;HSBC Continental Europe, Germany
30030889;00;HSBC Continental Europe, Germany
30030900;00;Merck Finck A Quintet Private Bank
30040000;13;Commerzbank
30040005;13;Commerzbank, Filiale Düsseldorf 2
30040048;13;Commerzbank GF-D48
30040060;09;Commerzbank Gf 660
30040061;09;Commerzbank Gf 661
30040062;09;Commerzbank CC
30040063;09;Commerzbank CC
30040098;13;Commerz Service-Center Intensive
30040099;13;Commerzbank Gf Comp. Center STS
30050000;08;Landesbank Hessen-Thüringen Girozentrale NL. Düsseldorf
30050110;00;Stadtsparkasse Düsseldorf
30060010;44;DZ BANK
30060601;A4;apoBank
30060992;91;PSD Bank Rhein-Ruhr
30070010;63;Deutsche Bank
30070024;63;Deutsche Bank
30070207;63;Postbank/DSL Ndl der Deutsche Bank
30070224;63;Postbank/DSL Ndl der Deutsche Bank
30080000;76;Commerzbank vormals Dresdner Bank
30080005;76;Commerzbank vormals Dresdner Bank Zw 05
30080022;76;Commerzbank vormals Dresdner Bank Ztv 22
30080038;76;Commerzbank vormals Dresdner Bank Zw 38
30080041;76;Commerzbank vormals Dresdner Bank Zw 41
30080053;76;Commerzbank vormals Dresdner Bank Zw 53
30080055;76;Commerzbank vormals Dresdner Bank Zw 55
30080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
30080061;76;Commerzbank vormals Dresdner Bank Zw 61
30080074;76;Commerzbank vormals Dresdner Bank Zw 74
30080080;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 3
30080081;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
30080082;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
30080083;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
30080084;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 7
30080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 8
30080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 9
30080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 10
30080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 11
30080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 12
30080095;76;Commerzbank vormals Dresdner Bank Zw 95
30089300;09;Commerzbank vormals Dresdner Bank ITGK I
30089302;09;Commerzbank vormals Dresdner Bank ITGK II
30110300;09;Sumitomo Mitsui Banking Corporation
30130100;09;DHB Bank, Niederlassung Deutschland
30130200;09;GarantiBank International
30130600;06;Isbank Fil Düsseldorf
30150001;09;Helaba Düsseldorf Gf Verrechnung FI-Dus
30150200;00;Kreissparkasse Düsseldorf
30160213;06;Volksbank Düsseldorf Neuss -alt-
30160266;06;Volksbank Düsseldorf Neuss (Gf GAA) -alt-
30220190;99;UniCredit Bank - HypoVereinsbank
30330800;01;flatexDEGIRO Bank
30351220;00;Stadt-Sparkasse Haan
30520000;09;RCI Banque Niederlassung Deutschland
30520037;28;RCI Banque Direkt
30524400;18;KBC Bank Ndl Deutschland
30530000;09;Bankhaus Werhahn
30530500;28;Bank11 für Privatkunden und Handel, Neuss
30550000;00;Sparkasse Neuss
30551240;00;Stadtsparkasse Kaarst-Büttgen -alt-
30560090;06;Volksbank Neuss -alt-
30560548;06;VR Bank
30560591;06;VR Bank (Gf GAA)
31010833;09;Openbank Deutschland
31040015;13;Commerzbank
31040060;09;Commerzbank CC
31040061;09;Commerzbank CC
31050000;00;Stadtsparkasse Mönchengladbach
31060181;06;Gladbacher Bank von 1922
31060517;06;Volksbank im Rheinland
31062154;06;Volksbank Brüggen-Nettetal -alt-
31062553;06;Volksbank Schwalmtal
31070001;63;Deutsche Bank
31070024;63;Deutsche Bank
31070206;63;Postbank/DSL Ndl der Deutsche Bank
31070224;63;Postbank/DSL Ndl der Deutsche Bank
31080015;76;Commerzbank vormals Dresdner Bank
31080061;76;Commerzbank vormals Dresdner Bank Zw 61
31251220;00;Kreissparkasse Heinsberg in Erkelenz
31261282;06;Volksbank Erkelenz -alt-
31263359;06;Raiffeisenbank Erkelenz -alt-
31460290;06;Volksbank Viersen
31470004;63;Deutsche Bank
31470024;63;Deutsche Bank
32040024;13;Commerzbank
32050000;00;Sparkasse Krefeld
32051996;00;Sparkasse der Stadt Straelen -alt-
32060362;06;Volksbank Düsseldorf Krefeld Neuss
32061384;06;Volksbank an der Niers
32061414;06;Volksbank Kempen-Grefrath
32070024;63;Deutsche Bank
32070080;63;Deutsche Bank
32080010;76;Commerzbank vormals Dresdner Bank
32250050;00;Verbandssparkasse Goch -alt-
32440023;13;Commerzbank
32450000;00;Sparkasse Rhein-Maas
32460422;06;Volksbank Kleverland
32470024;63;Deutsche Bank
32470077;63;Deutsche Bank
33020000;09;akf bank
33020190;99;UniCredit Bank - HypoVereinsbank
33030000;06;GEFA BANK
33040001;13;Commerzbank
33040310;13;Commerzbank Zw 117
33050000;00;Stadtsparkasse Wuppertal
33060098;06;Credit- und Volksbank Wuppertal -alt-
33060592;09;Sparda-Bank West
33070024;63;Deutsche Bank
33070090;63;Deutsche Bank
33080001;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
33080030;76;Commerzbank vormals Dresdner Bank
33080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
33080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 3
33080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
33080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
33440035;13;Commerzbank
33450000;00;Sparkasse Hilden-Ratingen-Velbert
33451220;00;Sparkasse Heiligenhaus -alt-
34040049;13;Commerzbank
34050000;00;Stadtsparkasse Remscheid
34051350;00;Sparkasse Radevormwald-Hückeswagen -alt-
34051570;00;Stadtsparkasse Wermelskirchen
34060094;00;Volksbank im Bergischen Land
34070024;63;Deutsche Bank
34070093;63;Deutsche Bank
34080031;76;Commerzbank vormals Dresdner Bank
34240050;13;Commerzbank
34250000;00;Stadt-Sparkasse Solingen
34270024;63;Deutsche Bank
34270094;63;Deutsche Bank
34280032;76;Commerzbank vormals Dresdner Bank
35040038;13;Commerzbank
35040085;13;Commerzbank, Gf Web-K
35050000;00;Sparkasse Duisburg
35060190;06;Bank für Kirche und Diakonie - KD-Bank
35060199;06;Bank für Kirche und Diakonie - KD-Bank (Gf GAA RB)
35060386;40;Volksbank Rhein-Ruhr
35070024;63;Deutsche Bank
35070030;63;Deutsche Bank
35080070;76;Commerzbank vormals Dresdner Bank
35080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
35080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
35080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 3
35080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
35080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
35090300;09;Bank für Schiffahrt (BFS) Fil d Ostfr VB Leer
35251000;00;Sparkasse Dinslaken-Voerde-Hünxe -alt-
35261248;06;Volksbank Dinslaken
35450000;00;Sparkasse am Niederrhein
35451460;00;Sparkasse Neukirchen-Vluyn -alt-
35451775;00;Sparkasse Rheinberg -alt-
35461106;06;Volksbank Niederrhein
35640064;13;Commerzbank
35650000;00;Niederrheinische Sparkasse RheinLippe
35660501;06;Volksbank Rhein-Lippe (GAA)
35660599;06;Volksbank Rhein-Lippe
35850000;00;Stadtsparkasse Emmerich-Rees -alt-
35860245;06;Volksbank Emmerich-Rees
36000000;09;Bundesbank eh Essen
36010043;24;Postbank Ndl der Deutsche Bank
36010424;09;Aareal Bank
36020030;09;National-Bank Essen
36020186;99;UniCredit Bank - HypoVereinsbank
36033300;09;Openbank Deutschland
36040039;13;Commerzbank
36040060;09;Commerzbank CC
36040061;09;Commerzbank CC
36040085;13;Commerzbank, Gf Web-K
36050105;78;Sparkasse Essen
36060192;06;Pax-Bank
36060295;06;Bank im Bistum Essen
36060488;34;GENO BANK ESSEN
36060591;09;Sparda-Bank West
36070024;63;Deutsche Bank
36070050;63;Deutsche Bank
36070208;63;Postbank/DSL Ndl der Deutsche Bank
36070224;63;Postbank/DSL Ndl der Deutsche Bank
36080080;76;Commerzbank vormals Dresdner Bank
36080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK  2
36089321;09;Commerzbank vormals Dresdner Bank ITGK
36240045;13;Commerzbank
36250000;06;Sparkasse Mülheim an der Ruhr
36270024;63;Deutsche Bank
36270048;63;Deutsche Bank
36280071;76;Commerzbank vormals Dresdner Bank
36540046;13;Commerzbank
36550000;00;Stadtsparkasse Oberhausen
36570024;63;Deutsche Bank
36570049;63;Deutsche Bank
36580072;76;Commerzbank vormals Dresdner Bank
37000000;09;Bundesbank
37010050;24;Postbank Ndl der Deutsche Bank
37010600;09;BNP Paribas Niederlassung Deutschland
37010699;09;BNP Paribas Niederlassung Deutschland
37011000;24;Postbank Ndl der Deutsche Bank
37019000;09;bunq Niederlassung Deutschland
37020090;99;UniCredit Bank - HypoVereinsbank
37020200;09;FNZ Bank
37020400;09;TOYOTA Kreditbank
37020411;09;TOYOTA Kreditbank (GF EG)
37020500;09;SozialBank
37020600;09;Openbank Deutschland
37021500;09;Ford Bank
37021548;09;Ford Bank (GF EG)
37027000;09;Openbank Deutschland
37030700;19;abcbank
37030800;06;Isbank Fil Köln
37040037;09;Commerzbank, CC SP
37040044;13;Commerzbank
37040048;13;Commerzbank GF-K48
37040060;09;Commerzbank CC
37040061;09;Commerzbank CC
37050198;00;Sparkasse KölnBonn
37050299;B5;Kreissparkasse Köln
37060120;06;Pax-Bank Gf MHD
37060193;06;Pax-Bank für Kirche und Caritas
37060194;06;Pax-Bank GF GAA
37060590;09;Sparda-Bank West
37060993;91;PSD Bank West
37062124;06;Bensberger Bank
37062365;06;Volksbank Rhein-Erft-Köln
37062600;06;VR Bank Bergisch Gladbach-Leverkusen
37063367;06;Raiffeisenbank Fischenich-Kendenich -alt-
37069101;06;Spar- und Darlehnskasse Aegidienberg -alt-
37069103;06;Raiffeisenbank Aldenhoven
37069125;06;Volksbank Berg
37069153;06;Spar- und Darlehnskasse Brachelen -alt-
37069164;06;Volksbank Meerbusch -alt-
37069252;06;Volksbank Erft
37069302;06;Raiffeisenbank -alt-
37069303;06;Volksbank Gemünd-Kall -alt-
37069306;06;Raiffeisenbank Grevenbroich -alt-
37069322;06;Raiffeisenbank Gymnich
37069330;06;Volksbank Haaren -alt-
37069331;06;Raiffeisenbank von 1895 Zw Horrem -alt-
37069342;06;Volksbank Heimbach
37069354;06;Raiffeisenbank Selfkant  -alt-
37069355;06;Spar- und Darlehnskasse Hoengen -alt-
37069381;06;VR-Bank Rur-Wurm -alt-
37069401;06;Raiffeisenbank Junkersdorf -alt-
37069405;06;Raiffeisenbank Kaarst
37069412;06;Volksbank im Westen
37069427;06;Volksbank Dünnwald-Holweide
37069429;06;Volksbank Köln-Nord -alt-
37069472;06;Raiffeisenbk Erftstadt -alt-
37069520;06;VR-Bank Bonn Rhein-Sieg
37069521;06;Raiffeisenbank Rhein-Berg -alt-
37069524;06;Raiffeisenbank Much-Ruppichteroth -alt-
37069627;06;Raiffeisenbank Voreifel
37069639;06;Rosbacher Raiffeisenbank -alt-
37069642;06;Raiffeisenbank Eifel
37069707;06;Raiffeisenbank Sankt Augustin -alt-
37069720;06;VR Bank EifelLand
37069805;06;Volksbank Wachtberg -alt-
37069833;06;Raiffeisenbk Wesseling -alt-
37069840;06;Volksbank Wipperfürth-Lindlar
37069991;06;Brühler Bank
37070000;63;Deutsche Bank
37070024;63;Deutsche Bank
37070060;63;Deutsche Bank
37070209;63;Postbank/DSL Ndl der Deutsche Bank
37070224;63;Postbank/DSL Ndl der Deutsche Bank
37080040;76;Commerzbank vormals Dresdner Bank
37080085;09;Commerzbank vormals Dresdner Bank Gf PCC DCC-ITGK 1
37080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
37080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
37080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
37080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 7
37080090;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 8
37080091;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 9
37080092;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 10
37080093;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 11
37080094;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 12
37080095;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 13
37080096;76;Commerzbank vormals Dresdner Bank Zw 96
37080097;76;Commerzbank vormals Dresdner Bank Zw 97
37080098;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 14
37080099;76;Commerzbank vormals Dresdner Bank Zw 99
37089340;09;Commerzbank vormals Dresdner Bank ITGK I
37089342;09;Commerzbank vormals Dresdner Bank ITGK II
37160087;06;Kölner Bank -alt-
37161289;06;VR-Bank Rhein-Erft -alt-
37540050;13;Commerzbank
37551020;00;Stadt-Sparkasse Leichlingen -alt-
37551440;00;Sparkasse Leverkusen
37551780;00;Stadt-Sparkasse Langenfeld
37570024;63;Deutsche Bank
37570064;63;Deutsche Bank
38010053;09;Postbank Ndl der Deutsche Bank
38010700;09;DSL Bank Ndl der Deutsche Bank
38010900;09;KfW Ndl Bonn
38010999;06;KfW Ausbildungsförderung Bonn
38011000;09;VÖB-ZVD Processing
38011001;09;VÖB-ZVD Processing
38011002;09;VÖB-ZVD Processing
38011003;09;VÖB-ZVD Processing
38011004;09;VÖB-ZVD Processing
38011005;09;VÖB-ZVD Processing
38011006;09;VÖB-ZVD Processing
38011007;09;VÖB-ZVD Processing
38011008;09;VÖB-ZVD Processing
38020090;99;UniCredit Bank - HypoVereinsbank
38040007;13;Commerzbank
38050000;00;Sparkasse Bonn -alt-
38051290;00;Stadtsparkasse Bad Honnef -alt-
38060186;06;Volksbank Köln Bonn
38070024;63;Deutsche Bank
38070059;63;Deutsche Bank
38070408;63;Postbank/DSL Ndl der Deutsche Bank
38070424;63;Postbank/DSL Ndl der Deutsche Bank
38070724;63;Deutsche Bank
38077724;63;Deutsche Bank
38080055;76;Commerzbank vormals Dresdner Bank
38160220;06;VR-Bank Bonn -alt-
38250110;00;Kreissparkasse Euskirchen
38260082;06;Volksbank Euskirchen
38440016;13;Commerzbank
38450000;00;Sparkasse Gummersbach
38452490;00;Sparkasse der Homburgischen Gemeinden -alt-
38462135;06;Volksbank Oberberg
38470024;63;Deutsche Bank
38470091;63;Deutsche Bank
38621500;38;Steyler Bank
38650000;00;Kreissparkasse Siegburg -alt-
38651390;00;Sparkasse Hennef -alt-
39020000;09;Aachener Bausparkasse
39040013;13;Commerzbank
39050000;00;Sparkasse Aachen
39060180;06;Aachener Bank -alt-
39061981;06;Heinsberger Volksbank -alt-
39070020;63;Deutsche Bank
39070024;63;Deutsche Bank
39070210;63;Postbank/DSL Ndl der Deutsche Bank
39070224;63;Postbank/DSL Ndl der Deutsche Bank
39080005;76;Commerzbank vormals Dresdner Bank
39080098;76;Commerzbank vormals Dresdner Bank Zw 98
39080099;76;Commerzbank vormals Dresdner Bank Zw 99
39160191;06;Pax-Bank
39161490;06;Volksbank Aachen Süd
39162980;06;VR-Bank -alt-
39362254;06;Raiffeisen-Bank Eschweiler
39540052;13;Commerzbank
39550110;00;Sparkasse Düren
39560201;06;Volksbank Düren -alt-
39570024;63;Deutsche Bank
39570061;63;Deutsche Bank
39580041;76;Commerzbank vormals Dresdner Bank
40022000;08;NRW.BANK
40030000;61;Münsterländische Bank Thie,Zndl. d.VR-Bank Westmünst.-alt-
40040028;13;Commerzbank
40050000;08;Landesbank Hessen-Thüringen Girozentrale NL. Düsseldorf
40050150;00;Sparkasse Münsterland Ost
40055555;09;LBS Landesbausparkasse Nord West
40060000;44;DZ BANK
40060265;34;DKM Darlehnskasse Münster
40060560;09;Sparda-Bank West
40061238;34;Volksbank Greven -alt-
40069226;34;Volksbank Lette-Darup-Rorup
40069266;34;Volksbank im Hochsauerland
40069283;34;Volksbank Schlangen
40069348;34;Volksbank Medebach -alt-
40069362;34;Volksbank -alt-
40069363;34;Volksbank Schermbeck
40069371;34;Volksbank Thülen -alt-
40069408;34;Volksbank Baumberge
40069477;34;Volksbank Wulfen -alt-
40069546;34;Volksbank Ascheberg-Senden
40069600;34;Volksbank Amelsbüren -alt-
40069601;34;Volksbank Ascheberg-Herbern -alt-
40069606;34;Volksbank Erle -alt-
40069622;34;Volksbank Seppenrade -alt-
40069709;34;Volksbank in der Hohen Mark
40069716;34;Volksbank Südkirchen-Capelle-Nordkirchen
40070024;63;Deutsche Bank
40070080;63;Deutsche Bank
40070211;63;Postbank/DSL Ndl der Deutsche Bank
40070224;63;Postbank/DSL Ndl der Deutsche Bank
40080040;76;Commerzbank vormals Dresdner Bank
40080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
40090900;91;VR Bank Westfalen-Lippe -alt-
40150001;09;Helaba Düsseldorf Gf Verrechnung FI-Münster
40153768;01;Verbundsparkasse Emsdetten Ochtrup -alt-
40154006;00;Sparkasse Gronau -alt-
40154476;00;Stadtsparkasse Lengerich -alt-
40154530;00;Sparkasse Westmünsterland
40154702;00;Stadtsparkasse Stadtlohn -alt-
40160050;34;Vereinigte Volksbank Münster -alt-
40163720;34;Volksbank Nordmünsterland -alt-
40164024;34;Volksbank Gronau-Ahaus
40164256;34;Volksbank Laer-Horstmar-Leer -alt-
40164352;34;Volksbank Nottuln
40164528;34;Volksbank Südmünsterland-Mitte -alt-
40164618;34;Volksbank Ochtrup-Laer
40164901;34;Volksbank Gescher
40165366;34;Volksbank Selm-Bork
40166439;34;Volksbank Lengerich/Lotte -alt-
40166800;34;Volksbank Buldern -alt-
40340030;13;Commerzbank
40350005;00;Stadtsparkasse Rheine -alt-
40351060;49;Kreissparkasse Steinfurt
40351220;00;Sparkasse Steinfurt -alt-
40361627;34;Volksbank Westerkappeln-Saerbeck -alt-
40361906;34;Volksbank im Münsterland
40363433;34;Volksbank Hörstel -alt-
40370024;63;Deutsche Bank
40370079;63;Deutsche Bank
41040018;13;Commerzbank
41041000;13;ZTB der Commerzbank
41050095;00;Sparkasse Hamm
41051605;00;Stadtsparkasse Werne -alt-
41051845;00;Sparkasse Bergkamen-Bönen
41061011;34;Spar- und Darlehnskasse Bockum-Hövel
41061903;34;BAG Bankaktiengesellschaft
41062215;34;Volksbank Bönen
41070024;63;Deutsche Bank
41070049;63;Deutsche Bank
41240048;13;Commerzbank
41250035;00;Sparkasse Beckum-Wadersloh -alt-
41260006;34;Volksbank Beckum -alt-
41261324;34;Volksbank Enniger-Ostenfelde-Westkirchen
41261419;34;Volksbank Oelde-Ennigerloh-Neubeckum -alt-
41262501;34;Volksbank -alt-
41280043;76;Commerzbank vormals Dresdner Bank
41440018;13;Commerzbank
41450075;00;Sparkasse Hellweg-Lippe
41451750;00;Sparkasse Werl -alt-
41460116;34;Volksbank Hellweg
41462295;34;Volksbank Wickede (Ruhr) -alt-
41650001;00;Sparkasse Lippstadt -alt-
41651770;00;Sparkasse Hochsauerland -alt-
41651815;00;Sparkasse Erwitte-Anröchte -alt-
41651965;00;Sparkasse Geseke
41660124;34;VR Bank Westfalen-Lippe
41661206;34;Volksbank Anröchte
41661504;34;Volksbank Benninghausen -alt-
41661719;34;Volksbank Brilon -alt-
41662465;34;Volksbank Störmede-Westenholz-Hörste
41662557;34;Volksbank Warstein-Belecke -alt-
41663335;34;Volksbank Hörste -alt-
41670024;63;Deutsche Bank
41670027;63;Deutsche Bank
41670028;63;Deutsche Bank
41670029;63;Deutsche Bank
41670030;63;Deutsche Bank
42030600;06;Isbank Fil Gelsenkirchen
42040040;13;Commerzbank
42050001;25;Sparkasse Gelsenkirchen
42070024;63;Deutsche Bank
42070062;63;Deutsche Bank
42080082;76;Commerzbank vormals Dresdner Bank
42260001;34;Volksbank Ruhr Mitte
42450040;00;Stadtsparkasse Gladbeck
42451220;00;Sparkasse Bottrop
42461435;34;Vereinte Volksbank
42640048;13;Commerzbank
42650150;00;Sparkasse Vest Recklinghausen
42651315;00;Stadtsparkasse Haltern am See -alt-
42661008;34;Volksbank Marl-Recklinghausen
42661088;34;Volksbank Marl-Recklinghausen (Gf GAA)
42661330;34;Volksbank Haltern -alt-
42661717;34;Volksbank Waltrop -alt-
42662320;34;Volksbank Dorsten -alt-
42680081;76;Commerzbank vormals Dresdner Bank
42840005;13;Commerzbank
42850035;00;Stadtsparkasse Bocholt
42860003;34;Volksbank Bocholt
42861239;34;Spar- und Darlehnskasse -alt-
42861387;34;Volksbank Westmünsterland
42861515;34;Volksbank Gemen -alt-
42861608;34;Volksbank Heiden
42861814;34;Volksbank Rhede
42862451;34;Volksbank Raesfeld und Erle
42870024;63;Deutsche Bank
42870077;63;Deutsche Bank
43000000;09;Bundesbank eh Bochum
43040036;13;Commerzbank
43050001;00;Sparkasse Bochum
43051040;00;Sparkasse Hattingen
43060129;34;Volksbank Bochum Witten
43060967;34;GLS Gemeinschaftsbank
43060988;34;GLS Gemeinschaftsbank (GAA)
43070024;63;Deutsche Bank
43070061;63;Deutsche Bank
43080083;76;Commerzbank vormals Dresdner Bank
43250030;00;Herner Sparkasse
44000000;09;Bundesbank eh Dortmund -alt-
44010046;24;Postbank Ndl der Deutsche Bank
44020090;99;UniCredit Bank - HypoVereinsbank
44040037;13;Commerzbank
44040060;09;Commerzbank CC
44040061;09;Commerzbank CC
44040085;13;Commerzbank, Gf Web-K
44050000;08;Landesbank Hessen-Thüringen Girozentrale NL. Düsseldorf
44050199;06;Sparkasse Dortmund
44060122;34;Volksbank Dortmund-Nordwest -alt-
44064406;09;Bank für Kirche und Diakonie - KD-Bank Gf Sonder-BLZ
44070024;63;Deutsche Bank
44070050;63;Deutsche Bank
44080050;76;Commerzbank vormals Dresdner Bank
44080055;76;Commerzbank vormals Dresdner Bank Zw 55
44080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
44080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
44089320;09;Commerzbank vormals Dresdner Bank ITGK
44090920;91;PSD Bank Dortmund -alt-
44152370;00;Sparkasse an der Lippe
44152490;00;Stadtsparkasse Schwerte -alt-
44160014;34;Dortmunder Volksbank
44340037;13;Commerzbank
44350060;00;Sparkasse UnnaKamen
44351380;00;Sparkasse Kamen -alt-
44351740;00;Sparkasse Fröndenberg -alt-
44361342;34;Volksbank Kamen-Werne -alt-
44540022;13;Commerzbank
44550045;00;Sparkasse der Stadt Iserlohn
44551210;00;Sparkasse Märkisches Sauerland Hemer-Menden
44570004;63;Deutsche Bank
44570024;63;Deutsche Bank
44580070;76;Commerzbank vormals Dresdner Bank
44580085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
44761312;34;Mendener Bank
44761534;34;Volksbank in Südwestfalen
45000000;09;Bundesbank eh Hagen
45040042;13;Commerzbank
45050001;E4;Sparkasse an Volme und Ruhr
45051485;00;Stadtsparkasse Herdecke -alt-
45060009;34;Märkische Bank
45061524;34;Volksbank Hohenlimburg
45070002;63;Deutsche Bank
45070024;63;Deutsche Bank
45080060;76;Commerzbank vormals Dresdner Bank
45240056;13;Commerzbank
45250035;00;Sparkasse Witten
45251480;00;Stadtsparkasse Wetter -alt-
45251515;00;Stadtsparkasse Sprockhövel -alt-
45260041;34;Volksbank Witten -alt-
45260475;34;Spar- u Kreditbank d Bundes Fr ev Gemeinden
45261547;34;Volksbank Sprockhövel
45450050;00;Sparkasse an Ennepe und Ruhr
45451060;00;Sparkasse Ennepetal-Breckerfeld -alt-
45451555;09;Sparkasse Schwelm-Sprockhövel
45660029;34;Volksbank Altena -alt-
45840026;13;Commerzbank
45841031;13;Commerzbank
45850005;00;Sparkasse Lüdenscheid -alt-
45851020;00;Vereinigte Sparkasse im Märkischen Kreis
45851665;00;Sparkasse Kierspe-Meinerzhagen
45860033;34;Volksbank Lüdenscheid -alt-
45861434;34;Volksbank Kierspe
45861617;34;Volksbank Meinerzhagen -alt-
46040033;13;Commerzbank
46050001;00;Sparkasse Siegen
46051240;00;Sparkasse Burbach-Neunkirchen
46051733;00;Stadtsparkasse Freudenberg -alt-
46051875;00;Stadtsparkasse Hilchenbach -alt-
46052855;00;Stadtsparkasse Schmallenberg -alt-
46053480;00;Sparkasse Wittgenstein
46060040;34;Volksbank Siegerland -alt-
46061724;34;VR-Bank Freudenberg-Niederfischbach
46062817;34;Volksbank Sauerland
46063405;34;Volksbank Wittgenstein
46070024;63;Deutsche Bank
46070090;63;Deutsche Bank
46080010;76;Commerzbank vormals Dresdner Bank
46240016;13;Commerzbank
46250049;00;Sparkasse Olpe-Drolshagen-Wenden
46251590;00;Sparkasse Finnentrop -alt-
46251630;00;Sparkasse Attendorn-Lennestadt-Kirchhundem
46260023;34;Volksbank Olpe -alt-
46261607;34;Volksbank Grevenbrück -alt
46261822;34;Volksbank Olpe-Wenden-Drolshagen
46262456;34;Volksbank Bigge-Lenne -alt-
46441003;13;Commerzbank
46451012;00;Sparkasse Mitten im Sauerland -alt-
46451250;00;Sparkasse Bestwig -alt-
46461126;34;Volksbank Sauerland -alt-
46462271;34;Spar- und Darlehnskasse Oeventrop -alt-
46464453;34;Volksbank Reiste-Eslohe -alt-
46640018;13;Commerzbank
46650005;00;Sparkasse Mitten im Sauerland
46660022;34;Volksbank Sauerland -alt-
46670007;63;Deutsche Bank
46670024;63;Deutsche Bank
46670204;63;Postbank/DSL Ndl der Deutsche Bank
46670224;63;Postbank/DSL Ndl der Deutsche Bank
47000000;09;Bundesbank Dortmund
47240047;13;Commerzbank
47250101;00;Sparkasse Paderborn -alt-
47251550;00;Sparkasse Höxter -alt-
47251740;00;Stadtsparkasse Delbrück -alt-
47260121;34;VerbundVolksbank OWL
47260234;34;Volksbank Elsen-Wewer-Borchen
47260307;34;Bank für Kirche und Caritas -alt-
47261429;34;Volksbank Haaren -alt-
47261603;34;Volksbank Brilon-Büren-Salzkotten -alt-
47262626;34;Volksbank Westenholz -alt-
47262703;34;Volksbank Delbrück-Hövelhof -alt-
47264367;34;Vereinigte Volksbank
47265383;34;Volksbank Wewelsburg-Ahden -alt-
47267216;34;Volksbank Borgentreich -alt-
47270024;63;Deutsche Bank
47270029;63;Deutsche Bank
47460028;34;Volksbank Warburger Land -alt-
47640051;13;Commerzbank
47650130;00;Sparkasse Paderborn-Detmold-Höxter
47651225;00;Stadtsparkasse Blomberg -alt-
47670023;63;Deutsche Bank
47670024;63;Deutsche Bank
47670205;63;Postbank/DSL Ndl der Deutsche Bank
47670224;63;Postbank/DSL Ndl der Deutsche Bank
47691200;34;Volksbank Ostlippe
47840065;13;Commerzbank
47840080;09;Commerzbank Zw 80
47850065;A7;Sparkasse Gütersloh-Rietberg-Versmold
47852760;00;Sparkasse Rietberg -alt-
47853355;00;Stadtsparkasse Versmold -alt-
47853520;00;Kreissparkasse Halle-Wiedenbrück
47860125;34;Volksbank in Ostwestfalen, Gütersloh
47861317;34;Volksbank im Ostmünsterland -alt-
47861518;34;Volksbank Harsewinkel -alt-
47862261;34;Volksbank Marienfeld -alt-
47862447;34;Volksbank Delbrück-Rietberg
47863373;34;Volksbank Versmold
47880031;76;Commerzbank vormals Dresdner Bank
48000000;09;Bundesbank
48020086;99;UniCredit Bank - HypoVereinsbank
48020151;09;ABN AMRO Bank, Frankfurt Branch
48021900;34;Bankverein Werther Zw Ndl der VerbundVolksbank OWL
48040035;13;Commerzbank
48040060;09;Commerzbank CC
48040061;09;Commerzbank CC
48050161;00;Sparkasse Bielefeld
48051580;00;Kreissparkasse Halle -alt-
48060036;34;Bielefelder Volksbank -alt-
48062051;34;Volksbank Halle/Westf
48062466;34;Spar-u Darlehnskasse Schloß Holte-Stukenbrock -alt-
48070020;63;Deutsche Bank
48070024;63;Deutsche Bank
48070040;63;Deutsche Bank
48070042;63;Deutsche Bank
48070043;63;Deutsche Bank
48070044;63;Deutsche Bank
48070045;63;Deutsche Bank
48070050;63;Deutsche Bank
48070052;63;Deutsche Bank
48080020;76;Commerzbank vormals Dresdner Bank
48089350;09;Commerzbank vormals Dresdner Bank ITGK
48250110;00;Sparkasse Lemgo
48291490;34;Volksbank Bad Salzuflen
49040043;13;Commerzbank
49050101;00;Sparkasse Minden-Lübbecke
49051065;00;Stadtsparkasse Rahden
49051285;00;Sparkasse Bad Oeynhausen-Porta Westfalica
49051990;00;Stadtsparkasse Porta Westfalica -alt-
49060127;34;Volksbank Mindener Land -alt-
49060392;34;Volksbank Minden -alt-
49061470;34;Volksbank Stemweder Berg -alt-
49061510;34;Volksbank Eisbergen -alt-
49070024;63;Deutsche Bank
49070028;63;Deutsche Bank
49080025;76;Commerzbank vormals Dresdner Bank
49092650;34;Volksbank PLUS
49240096;13;Commerzbank
49262364;34;Volksbank Schnathorst -alt-
49440043;13;Commerzbank
49450120;00;Sparkasse Herford
49490070;34;Volksbank Herford-Mindener Land -alt-
50000000;09;Bundesbank
50010060;24;Postbank Ndl der Deutsche Bank
50010200;09;AKBANK
50010300;09;First Commercial Bank, Frankfurt Branch
50010424;09;Aareal Bank ehem. Filiale Frankfurt
50010517;09;ING-DiBa
50010700;B7;Oldenburgische Landesbank AG
50010900;09;Bank of America Europe, Frankfurt Branch
50010910;09;Bank of America Europe, Frankfurt Branch
50012800;28;ALTE LEIPZIGER Bauspar
50015001;28;J&T BANKA, Zweigniederlassung Deutschland
50016600;09;Western Union Intl. Bank Niederlassung Deutschland
50020200;60;ODDO BHF
50020400;09;KfW Kreditanstalt für Wiederaufbau Frankfurt
50020500;09;Landwirtschaftliche Rentenbank
50020700;09;Nexent Bank Ndl. Deutschland
50020800;09;Intesa Sanpaolo Frankfurt
50021000;60;ING Bank
50021100;60;FIL Fondsbank
50021120;60;FIL Fondsbank
50022200;09;Hyundai Capital Bank Europe
50024024;09;C24 Bank
50025000;10;Stellantis Bank Niederlassung Deutschland
50026600;00;UNLIMINT EU Zweigniederlassung Deutschland
50030000;09;Stellantis Bank Niederlassung Deutschland
50030010;09;Stellantis Bank Niederlassung Deutschland
50030500;09;BNP Paribas Niederlassung Deutschland
50030600;09;Deutsche WertpapierService Bank
50030700;09;DenizBank (Wien) Zw Frankfurt
50031000;06;Triodos Bank Deutschland
50031900;06;BANCO BILBAO VIZCAYA ARGENTARIA, Niederlassung Deutschland
50033300;09;Openbank Deutschland
50034200;09;OPEN BANK, Zweigniederlassung Deutschand
50038800;09;Agricultural Bank of China, Frankfurt Branch
50040000;13;Commerzbank
50040005;13;Commerzbank, Filiale Frankfurt 2
50040010;13;Commerzbank (IPC PARIS)
50040011;13;Commerzbank (IPC VIENNA)
50040012;13;Commerzbank (IPC MILANO)
50040013;13;Commerzbank (IPC AMSTERDAM)
50040014;13;Commerzbank (IPC BRUSSEL)
50040015;13;Commerzbank (IPC MADRID)
50040016;13;Commerzbank (CLB New York) FFM
50040017;13;Commerzbank (CLB Singapore) Frankfurt
50040018;13;Commerzbank (CLB London)
50040019;13;Commerzbank (CLB Zürich)
50040020;13;Commerzbank (CLB Prag)
50040021;13;Commerzbank (CLB Moskau)
50040022;13;Commerzbank (CLB Hamburg)
50040033;09;Commerzbank Gf BRS
50040038;13;Commerzbank, MBP
50040040;13;Commerzbank Gf ZRK
50040048;13;Commerzbank GF-F48
50040050;09;Commerzbank, CC SP
50040051;13;Commerzbank Center Dresdner Bank Frankfurt
50040052;13;Commerzbank Service - BZ Frankfurt
50040060;09;Commerzbank Gf 460
50040061;09;Commerzbank Gf 461
50040062;09;Commerzbank CC
50040063;09;Commerzbank CC
50040075;13;Commerzbank Gf ZCM
50040084;13;Commerzbank, GF Web-K CMTS2
50040085;13;Commerzbank, Gf Web-K
50040086;13;Commerzbank, GF Web-K CMTS
50040087;13;Commerzbank, Gf Web-K CMTS3
50040088;13;Commerzbank, INT 1
50040099;13;Commerzbank INT
50042500;13;Commerzbank Zw 425 - keine Auslandsbanken
50044444;13;Commerzbank Vermögensverwaltung
50047010;13;Commerzbank Service - BZ
50050000;00;Landesbank Hessen-Thür Girozentrale
50050201;96;Frankfurter Sparkasse
50050222;19;Frankfurter Sparkasse GF 1822direkt
50050999;00;DekaBank Frankfurt
50060000;09;DZ Bank
50060400;09;DZ BANK
50060412;09;DZ BANK GF DZH
50060413;09;DZ BANK GF ODA
50060414;09;DZ BANK GF BSH
50060415;09;DZ BANK GF BSH
50060416;09;DZ BANK GF VK6
50060417;09;DZ BANK GF BMT
50060418;09;DZ BANK GF BMT
50060419;09;DZ BANK GF VRF
50060420;09;DZ BANK GF V20
50060421;09;DZ BANK GF AIS
50060422;09;DZ BANK GF V22
50060423;09;DZ BANK GF V23
50060424;09;DZ BANK GF V24
50060425;09;DZ BANK GF BSH
50060474;09;DZ BANK, Deutsche Zentral-Genossenschaftsbank
50061741;32;Raiffeisenbank im Hochtaunus -alt-
50069126;32;VR Bank Alzey-Land-Schwabenheim
50069146;32;Volksbank Grebenhain
50069187;32;Volksbank Egelsbach -alt-
50069241;32;Raiffeisenkasse Erbes-Büdesheim und Umgebung -alt-
50069345;32;Raiffeisenbank
50069455;32;Hüttenberger Bank
50069477;32;Raiffeisenbank Kirtorf
50069693;32;Raiffeisenbank Bad Homburg Ndl d FrankfurterVB
50069842;32;Raiffeisen Volksbank
50069976;32;Volksbank Wißmar
50070010;63;Deutsche Bank
50070011;63;Deutsche Bank
50070024;63;Deutsche Bank
50070050;09;Deutsche Bank
50070051;09;Deutsche Bank
50070052;09;Deutsche Bank
50070053;09;Deutsche Bank
50070054;09;Deutsche Bank
50070055;09;Deutsche Bank
50070056;09;Deutsche Bank
50070057;09;Deutsche Bank
50070058;09;Deutsche Bank
50070059;09;Deutsche Bank
50070060;09;Deutsche Bank
50070061;09;Deutsche Bank
50070062;09;Deutsche Bank
50070063;09;Deutsche Bank
50070064;09;Deutsche Bank
50070065;09;Deutsche Bank
50070324;63;Postbank/DSL Ndl der Deutsche Bank
50070371;63;Postbank/DSL Ndl der Deutsche Bank
50070435;63;Deutsche Bank
50070436;63;Deutsche Bank
50070437;63;Deutsche Bank
50070438;63;Deutsche Bank
50070439;63;Deutsche Bank
50073019;63;Deutsche Bank
50073024;63;Deutsche Bank
50073081;63;Deutsche Bank Europe
50080000;76;Commerzbank vormals Dresdner Bank
50080015;76;Commerzbank vormals Dresdner Bank Zw 15
50080025;76;Commerzbank vormals Dresdner Bank Zw 25
50080035;76;Commerzbank vormals Dresdner Bank Zw 35
50080055;76;Commerzbank vormals Dresdner Bank Zw 55
50080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
50080060;76;Commerzbank vormals Dresdner Bank Gf DrKW
50080061;76;Commerzbank vormals Dresdner Bank Gf DrKWSL
50080077;09;Commerzbank, GF Wüstenrot BSPK
50080079;76;Commerzbank vormals Dresdner Bank ESOP
50080080;76;Commerzbank vormals Dresdner Bank Bs 80
50080082;76;Commerzbank vormals Dresdner Bank Gf AVB
50080086;09;Commerzbank vormals Dresdner Bank ITGK 3
50080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
50080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
50080089;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
50080091;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 7
50080092;76;Commerzbank vormals Dresdner Bank Finance and Controlling
50080099;76;Commerzbank vormals Dresdner Bank Zw 99
50080300;76;Commerzbank vormals Dresdner Bank Private Banking Inland
50083007;76;Commerzbank vormals Dresdner Bank
50083838;76;Commerzbank vormals Dresdner Bank in Frankfurt MBP
50089400;09;Commerzbank vormals Dresdner Bank ITGK
50090500;09;Sparda-Bank Hessen
50090900;91;PSD Bank Hessen-Thüringen -alt-
50092100;06;Freikirchen.Bank
50092200;06;Volksbank Main-Taunus -alt-
50092900;06;Volksbank Usinger Land Ndl d Frankfurter VB
50093000;06;Rüsselsheimer Volksbank -alt-
50093010;06;Rüsselsheimer Volksbank GAA -alt-
50093400;06;Volksbank Kelsterbach Ndl d Frankfurter VB
50110200;09;Industrial and Commercial Bank of China
50110400;09;AKA Ausfuhrkredit GmbH
50110500;09;NATIXIS Zweigniederlassung Deutschland
50110636;09;Standard Chartered Bank Frankfurt
50110700;09;Frankfurter Bankgesellschaft (Deutschland)
50110800;09;J.P. Morgan
50110801;09;J.P. Morgan
50110808;09;J.P. Morgan Gf Chase
50110855;09;J.P. Morgan
50110900;09;Navy Federal Credit Union - Overseas Military Bank
50120100;09;ICICI Bank UK, Germany Branch
50120383;09;ABN AMRO Bank Frankfurt Branch
50120600;09;Bank of Communications Frankfurt branch
50120800;00;UniCredit German Branch
50120801;00;UniCredit German Branch - Gf Mass settlements
50120900;06;VakifBank International Wien Zndl Deutschland
50127000;09;PKO Bank Polski Niederlassung Deutschland
50127700;09;PAYONE
50130000;09;National Bank of Pakistan Zndl Frankfurt
50130400;10;Merck Finck A Quintet Private Bank
50130600;09;UBS Europe
50131000;09;Vietnam Joint Stock Commercial Bank for Industry and Trade
50131700;09;The Korea Development Bank, Frankfurt Branch
50190000;06;Frankfurter Volksbank Rhein-Main
50190300;06;Volksbank Höchst a.M., ZwNdl. der Frankfurter VB -alt-
50190400;06;Volksbank Griesheim -alt-
50210200;18;Rabobank International Frankfurt Branch
50210295;09;Rabobank International Frankfurt Branch
50210800;06;ProCredit Bank, Frankfurt am Main
50210900;06;Citibank Europe Germany Branch
50215500;09;ABN AMRO Bank, Frankfurt Branch
50220085;09;UBS Europe
50220101;09;Kommunalkredit Austria, Zweigstelle Deutschland
50220300;09;WOORI BANK EUROPE
50220500;00;Lloyds Bank
50220707;00;CAIXABANK Zweigniederlassung Deutschland
50220900;00;ABN AMRO Bank, Frankfurt Branch
50228899;09;FIB Frankfurt International Bank
50230000;00;Arab Banking Corporation Zweigniederlassung Frankfurt
50230600;06;Isbank Filiale Frankfurt
50230700;00;Metzler, B. - seel Sohn & Co
50230800;09;Ikano Bank
50230888;09;Ikano Bank
50234500;09;KT Bank
50250200;09;Deutsche Leasing Finance
50310400;46;Barclays Bank Ireland Frankfurt Branch
50310900;09;China Construction Bank Ndl Frankfurt
50320000;00;OWH
50320191;99;UniCredit Bank - HypoVereinsbank
50320500;09;Banco Santander Filiale Frankfurt
50320600;09;Attijariwafa bank Europa ZNdl. Frankfurt
50320900;09;Bank Pictet & Cie (Europe)
50324000;31;ABN AMRO Bank, Frankfurt Branch
50330000;06;State Bank of India
50330200;06;Raisin Bank
50330201;09;Raisin Bank
50330300;09;The Bank of New York Mellon
50330500;09;BANQUE CHAABI DU MAROC Agentur Frankfurt Ndl. Deutschland
50330600;09;Bank Sepah-Iran
50334400;09;The Bank of New York Mellon NL Frankfurt
50339900;09;German branch of Unifiedpost Payments
50400000;09;Bundesbank Zentrale
50510300;09;SMBC Bank EU
50520190;99;UniCredit Bank - HypoVereinsbank
50530000;06;Cronbank
50540028;13;Commerzbank
50550020;06;Städtische Sparkasse Offenbach a.M.
50560102;32;Raiffeisenbank Offenbach/M.-Bieber -alt-
50561315;32;Vereinigte Volksbank Maingau -alt-
50570018;63;Deutsche Bank
50570024;63;Deutsche Bank
50580005;76;Commerzbank vormals Dresdner Bank
50580085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
50590000;06;Offenbacher Volksbank -alt-
50592200;32;VR Bank Dreieich-Offenbach
50640015;13;Commerzbank
50650023;00;SPARKASSE HANAU
50652124;00;Sparkasse Langen-Seligenstadt
50661639;32;VR RegionalBank
50661816;06;Volksbank Heldenbergen Ndl d Frankfurter VB
50662299;32;Raiffeisenbank Bruchköbel -alt-
50662669;32;Raiffeisenbank Maintal Ndl d Frankfurter VB
50663699;32;Raiffeisenbank
50670009;63;Deutsche Bank
50670024;63;Deutsche Bank
50680002;76;Commerzbank vormals Dresdner Bank
50680085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
50690000;32;Volksbank Raiffeisenbank Hanau Ndl d Frankf VB
50691300;09;DZB BANK
50692100;06;Volksbank Seligenstadt
50740048;13;Commerzbank
50750094;01;Kreissparkasse Gelnhausen
50761333;06;Volksbank -alt-
50763319;32;Raiffeisenbank Vogelsberg -alt-
50780006;76;Commerzbank vormals Dresdner Bank
50790000;32;VR Bank Bad Orb-Gelnhausen
50793300;06;Birsteiner Volksbank -alt-
50794300;32;VR Bank Wächtersbach/Bad Soden-Salmünster -alt
50810900;09;Deutsche Bausparkasse Badenia (ehem. DBS Bausparkasse)
50820292;99;UniCredit Bank - HypoVereinsbank
50835800;09;MCE Bank
50840005;13;Commerzbank
50850049;00;Landesbank Hessen-Thür Girozentrale
50850150;09;Sparkasse Darmstadt und Dieburg
50851952;00;Sparkasse Odenwaldkreis
50852553;00;Kreissparkasse Groß-Gerau
50852651;00;Sparkasse Dieburg -alt-
50861393;32;Spar- und Darlehnskasse Zell -alt-
50861501;32;Raiffeisenbank Nördliche Bergstraße
50862311;32;Volksbank Gräfenhausen -alt-
50862408;32;Vereinigte Volksbank Griesheim-Weiterstadt -alt-
50862703;32;Volksbank Gersprenztal-Otzberg
50862835;32;Raiffeisenbank Schaafheim -alt-
50862903;32;Volksbank Mainspitze
50863513;32;Vereinigte Volksbank Raiffeisenbank
50865224;32;VB Mörfelden-Walldorf Ndl d Frankfurter VB
50865503;32;Volksbank -alt-
50870005;63;Deutsche Bank
50870024;63;Deutsche Bank
50870324;63;Postbank/DSL Ndl der Deutsche Bank
50870393;63;Postbank/DSL Ndl der Deutsche Bank
50880050;76;Commerzbank vormals Dresdner Bank
50880085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
50880086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
50890000;06;Volksbank Darmstadt - Südhessen -alt-
50950068;00;Sparkasse Bensheim
50951469;01;Sparkasse Starkenburg
50961206;32;VR Bank Ried-Überwald, Bürstadt
50961592;32;Volksbank Weschnitztal
50961685;32;Volksbank Überwald-Gorxheimertal -alt-
50970004;63;Deutsche Bank
50970024;63;Deutsche Bank
51010400;09;Aareal Bank
51020000;60;ODDO BHF
51020186;99;UniCredit Bank - HypoVereinsbank
51040038;13;Commerzbank
51050015;A2;Nassauische Sparkasse
51051000;56;S Broker Wiesbaden
51070021;63;Deutsche Bank
51070024;63;Deutsche Bank
51080060;76;Commerzbank vormals Dresdner Bank
51080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
51080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK2
51089410;09;Commerzbank vormals Dresdner Bank ITGK
51090000;06;Wiesbadener Volksbank
51091500;06;Rheingauer Volksbank -alt-
51091501;06;Rheingauer Volksbank (Gf GAA)
51140029;13;Commerzbank
51150018;00;Kreissparkasse Limburg
51151919;00;Kreissparkasse Weilburg
51161606;32;Volksbank Langendernbach
51170010;63;Deutsche Bank
51170024;63;Deutsche Bank
51180041;76;Commerzbank vormals Dresdner Bank
51190000;06;Vereinigte Volksbank Limburg -alt-
51191800;06;Volksbank Schupbach -alt-
51192200;32;Volks- und Raiffeisenbank Weilmünster -alt-
51210600;09;BNP Paribas Niederlassung Deutschland
51210606;09;BNP Paribas Niederlassung Deutschland
51210699;09;BNP Paribas Niederlassung Deutschland
51210700;06;NIBC Bank Zndl Frankfurt am Main
51210800;09;Societe Generale
51210801;09;Societe Generale
51210802;09;Societe Generale
51210803;09;Societe Generale
51211000;09;NATIXIS Pfandbriefbank
51220200;09;Skandinaviska Enskilda Banken (publ) Frankfurt Branch
51220400;09;Bank Saderat Iran
51220700;09;ZIRAAT BANK International
51220800;09;Banco do Brasil
51220900;09;Morgan Stanley Bank
51220910;50;Morgan Stanley Bank
51230500;09;Standard Chartered Bank
51230502;09;Standard Chartered Bank
51230555;09;Ikano Bank
51250000;06;Taunus-Sparkasse
51340013;13;Commerzbank
51343224;13;Commerzbank
51350025;10;Sparkasse Gießen
51351526;00;Sparkasse Grünberg
51352227;00;Sparkasse Laubach-Hungen
51361021;32;Volksbank Heuchelheim
51370008;63;Deutsche Bank
51370024;63;Deutsche Bank
51380040;76;Commerzbank vormals Dresdner Bank
51380085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
51390000;06;Volksbank Mittelhessen
51410700;09;Bank of China
51420200;11;Misr Bank-Europe
51420300;17;Bank Julius Bär Deutschland
51430400;09;Goldman Sachs
51430410;09;Goldman Sachs
51432100;09;Saman Bank Niederlassung Frankfurt
51540037;13;Commerzbank
51550035;00;Sparkasse Wetzlar
51570008;63;Deutsche Bank
51570024;63;Deutsche Bank
51580044;76;Commerzbank vormals Dresdner Bank
51591300;06;Volksbank Brandoberndorf
51640043;13;Commerzbank
51650045;00;Sparkasse Dillenburg
51690000;06;Volksbank Dill -alt-
51691500;06;Volksbank Herborn-Eschenburg -alt-
51752267;00;Sparkasse Battenberg -alt-
51762434;06;VR Bank Lahn-Dill
51850079;06;Sparkasse Oberhessen
51861325;06;BVB Volksbank Ndl d Frankfurter Volksbank
51861403;32;Volksbank Butzbach
51861616;32;Landbank Horlofftal
51861806;32;Volksbank Ober-Mörlen
51961023;32;Volksbank Ulrichstein
51961801;32;Volksbank Feldatal -alt-
51990000;06;Volksbank Lauterbach-Schlitz -alt-
52040021;13;Commerzbank
52050000;00;Landeskreditkasse Kassel
52050353;05;Kasseler Sparkasse
52051373;00;Stadtsparkasse Borken (Hessen) -alt-
52051555;00;Stadtsparkasse Felsberg -alt-
52051877;00;Stadtsparkasse Grebenstein
52052154;00;Kreissparkasse Schwalm-Eder
52053458;00;Sparkasse Borken-Schwalmstadt
52060000;09;DZ BANK
52060208;32;Kurhessische Landbank
52060410;32;Evangelische Bank
52060420;32;Evangelische Bank (Gf GAA)
52061303;32;Raiffeisenbank Borken Nordhessen -alt-
52062200;32;VR-Bank Chattengau -alt-
52062601;32;VR PartnerBank Chattengau-Schwalm-Eder
52063369;32;VR-Bank Spangenberg-Morschen
52063550;32;Raiffeisenbank HessenNord
52064156;32;Raiffeisenbank
52069013;32;Raiffeisenbank Burghaun -alt-
52069029;32;Spar-u. Kredit-Bank
52069065;32;Raiffeisenbank Langenschwarz -alt-
52069149;32;Raiffeisenbank Volkmarsen -alt-
52069519;32;Frankenberger Bank Raiffeisenbank -alt-
52070012;63;Deutsche Bank
52070024;63;Deutsche Bank
52071212;63;Deutsche Bank
52071224;63;Deutsche Bank
52080080;76;Commerzbank vormals Dresdner Bank
52080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK1
52090000;06;Volksbank Kassel Göttingen
52240006;13;Commerzbank
52250030;00;Sparkasse Werra-Meißner
52260385;32;VR-Bank Mitte
52270012;63;Deutsche Bank
52270024;63;Deutsche Bank
52350005;00;Sparkasse Waldeck-Frankenberg
52360059;32;Waldeck-Frankenberger Bank
52410300;09;ReiseBank
52410310;09;ReiseBank Gf2
52410400;19;KEB Hana Bank (Deutschland)
52411000;09;ReiseBank Gf3 vormals Cash Express
52411010;09;ReiseBank Gf4 vormals Cash Express
52420000;09;Credit Agricole CIB Deutschland
52420300;09;SHINHAN BANK EUROPE
52420600;30;Piraeus Bank Frankfurt Branch
52420700;09;SECB Swiss Euro Clearing Bank
52430000;00;TARGOBANK FIRMENKUNDEN CIB
53040012;13;Commerzbank
53050180;01;Sparkasse Fulda
53051396;01;Kreissparkasse Schlüchtern
53060180;32;VR Bank Fulda -alt-
53061230;32;VR-Bank NordRhön
53061313;32;VR Bank Schlüchtern-Birstein -alt-
53062035;32;Raiffeisenbank im Fuldaer Land
53062350;32;Raiffeisenbank Biebergrund-Petersberg
53064023;32;Raiffeisenbank -alt-
53070007;63;Deutsche Bank
53070024;63;Deutsche Bank
53070324;63;Postbank/DSL Ndl der Deutsche Bank
53070394;63;Postbank/DSL Ndl der Deutsche Bank
53080030;76;Commerzbank vormals Dresdner Bank
53093200;32;VR VerbundBank
53093255;32;AgrarBank
53240048;13;Commerzbank
53250000;A6;Sparkasse Bad Hersfeld-Rotenburg
53260145;32;Raiffeisenbank Asbach-Sorga -alt-
53261202;32;Bankverein Bebra -alt-
53261342;32;Raiffeisenbank Werratal-Landeck
53262073;32;Raiffeisenbank Haunetal -alt-
53262455;32;Raiffeisenbank Ronshausen-Marksuhl -alt-
53270012;63;Deutsche Bank
53270024;63;Deutsche Bank
53280081;76;Commerzbank vormals Dresdner Bank
53290000;06;VR-Bankverein Bad Hersfeld-Rotenburg -alt-
53340024;13;Commerzbank
53350000;06;Sparkasse Marburg-Biedenkopf
53370008;63;Deutsche Bank
53370024;63;Deutsche Bank
53380042;76;Commerzbank vormals Dresdner Bank
53381843;76;Commerzbank vormals Dresdner Bank
54020090;99;UniCredit Bank - HypoVereinsbank
54030011;09;Service Credit Union Overseas Headquarters
54040042;13;Commerzbank
54050110;00;Stadtsparkasse Kaiserslautern -alt-
54050220;00;Sparkasse Kaiserslautern
54051550;00;Kreissparkasse Kusel
54051660;B2;Stadtsparkasse Landstuhl -alt-
54051990;00;Sparkasse Donnersberg
54061650;32;VR-Bank Westpfalz -alt-
54062027;32;Raiffeisenbank Donnersberg -alt-
54070024;63;Deutsche Bank
54070092;63;Deutsche Bank
54080021;76;Commerzbank vormals Dresdner Bank
54090000;06;Volksbank Kaiserslautern
54091700;06;Volksbank Lauterecken
54091800;06;VR Bank Nordwestpfalz -alt-
54092400;06;Volksbank Glan-Münchweiler
54220091;99;UniCredit Bank - HypoVereinsbank
54240032;13;Commerzbank
54250010;00;Sparkasse Südwestpfalz
54261700;32;VR-Bank Südwestpfalz Pirmasens-Zweibrücken
54270024;63;Deutsche Bank
54270096;63;Deutsche Bank
54280023;76;Commerzbank vormals Dresdner Bank
54291200;32;Raiffeisen- u Volksbank Dahn -alt-
54500000;09;Bundesbank
54510067;24;Postbank Ndl der Deutsche Bank
54520194;99;UniCredit Bank - HypoVereinsbank
54540033;13;Commerzbank
54550010;00;Sparkasse Vorderpfalz
54550120;00;Kreissparkasse Rhein-Pfalz
54561310;32;RV Bank Rhein-Haardt -alt-
54570024;63;Deutsche Bank
54570094;63;Deutsche Bank
54580020;76;Commerzbank vormals Dresdner Bank
54620093;99;UniCredit Bank - HypoVereinsbank
54640035;13;Commerzbank
54651240;00;Sparkasse Rhein-Haardt
54661800;32;Raiffeisenbank Freinsheim -alt-
54663270;32;Raiffeisenbank Friedelsheim-Rödersheim -alt-
54670024;63;Deutsche Bank
54670095;63;Deutsche Bank
54680022;76;Commerzbank vormals Dresdner Bank
54691200;06;VR Bank Mittelhaardt
54750010;00;Kreis- und Stadtsparkasse Speyer
54790000;06;Vereinigte VR Bank Kur- und Rheinpfalz
54850010;00;Sparkasse Südpfalz
54851440;00;Sparkasse Germersheim-Kandel -alt-
54861190;32;Raiffeisenbank Oberhaardt-Gäu -alt-
54862390;32;Raiffeisenbank -alt-
54862500;32;VR Bank Südpfalz
54891300;06;VR Bank Südliche Weinstraße-Wasgau
55000000;09;Bundesbank
55010400;01;Aareal Bank GF - Banking & Digital Solutions -
55010424;09;Aareal Bank ehem. Filiale Mainz
55010482;01;Aareal Bank GF BDS New Markets + Products
55010625;09;Aareal Bank Clearing Wiesbaden
55010800;09;Investitions- und Strukturbank RP
55020000;60;ODDO BHF
55020100;09;Bausparkasse Mainz
55020486;99;UniCredit Bank - HypoVereinsbank
55020500;09;SozialBank
55020555;09;SozialBank
55020600;09;Aareal Bank (formerly Westdeutsche ImmobilienBank)
55020700;16;Süd-West-Kreditbank Finanzierung
55030500;09;TARGOBANK Gf FG
55033300;09;Openbank Deutschland
55040022;13;Commerzbank
55040060;09;Commerzbank CC
55040061;09;Commerzbank CC
55050000;59;ZV Landesbank Baden-Württemberg
55050120;00;Sparkasse Mainz -alt-
55060321;32;VR-Bank Mainz -alt-
55060417;32;VR-Bank Mainz -alt-
55060611;32;Raiffeisenbank in Rheinhessen
55061303;32;Budenheimer Volksbank
55061507;32;VR-Bank Mainz -alt-
55061907;32;Volksbank Rhein-Selz -alt-
55070024;63;Deutsche Bank
55070040;63;Deutsche Bank
55070324;63;Postbank/DSL Ndl der Deutsche Bank
55070396;63;Postbank/DSL Ndl der Deutsche Bank
55080044;76;Commerzbank, TF MZ 1
55080065;76;Commerzbank vormals Dresdner Bank
55080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
55080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
55080088;76;Commerzbank, TF MZ 2
55090500;09;Sparda-Bank Südwest
55091200;06;Volksbank Alzey-Worms
55150098;09;Clearingkonto LRP-SI
55160195;06;Pax-Bank
55190000;00;Volksbank Darmstadt Mainz
55340041;13;Commerzbank
55350010;A7;Rheinhessen Sparkasse
55361202;32;VR Bank
55362071;32;Volksbank Bechtheim -alt-
55390000;06;Volksbank Worms-Wonnegau -alt-
56020086;99;UniCredit Bank - HypoVereinsbank
56050180;00;Sparkasse Rhein-Nahe
56051790;00;Kreissparkasse Rhein-Hunsrück
56061151;38;Raiffeisenbank Kastellaun
56061472;38;Vereinigte Volksbank Raiffeisenbank
56062227;40;Volksbank Rheinböllen
56070024;63;Deutsche Bank
56070040;63;Deutsche Bank
56090000;38;Volksbank Rhein-Nahe-Hunsrück
56240050;13;Commerzbank
56250030;B2;Kreissparkasse Birkenfeld
56261735;38;Raiffeisenbank Nahe
56270024;63;Deutsche Bank
56270044;63;Deutsche Bank
57000000;09;Bundesbank
57020086;99;UniCredit Bank - HypoVereinsbank
57020301;09;MMV Bank
57020500;D7;Oyak Anker Bank
57020600;09;Debeka Bausparkasse
57040044;13;Commerzbank
57050120;00;Sparkasse Koblenz
57051001;00;Kreissparkasse Westerwald -alt-
57051870;00;Kreissparkasse Cochem-Zell -alt-
57060000;44;DZ BANK
57062675;38;Raiffeisenbank -alt-
57064221;38;Volksbank Mülheim-Kärlich -alt-
57069067;38;Raiffeisenbank Lutzerather Höhe -alt-
57069081;38;Raiffeisenbank Moselkrampen -alt-
57069144;38;Raiffeisenbank MEHR
57069238;38;Raiffeisenbank Neustadt
57069257;38;Raiffeisenbank Untermosel -alt-
57069315;38;Raiffeisenbank Straßenhaus -alt-
57069361;38;Raiffeisenbank Welling -alt-
57069727;38;Raiffeisenbank Irrel -alt-
57069806;09;VR-Bank Hunsrück-Mosel -alt-
57070024;63;Deutsche Bank
57070045;63;Deutsche Bank
57070324;63;Postbank/DSL Ndl der Deutsche Bank
57070395;63;Postbank/DSL Ndl der Deutsche Bank
57080070;76;Commerzbank vormals Dresdner Bank
57090000;64;Volksbank Koblenz Mittelrhein -alt-
57090010;64;Volksbank Koblenz Mittelrhein GAA -alt-
57090900;91;PSD Bank Koblenz -alt-
57091000;06;Volksbank Montabaur-Höhr-Grenzhausen -alt-
57092800;06;Volksbank Rheingau-Lahn-Limburg
57263015;38;Raiffeisenbank Unterwesterwald -alt-
57351030;00;Sparkasse Westerwald-Sieg
57361476;38;Volksbank Gebhardshain
57363243;38;Raiffeisenbank Niederfischbach -alt-
57391200;06;Volksbank Daaden
57391500;06;Volksbank Hamm/Sieg
57391800;06;Westerwald Bank
57450120;00;Sparkasse Neuwied
57460117;38;VR Bank Rhein-Mosel -alt-
57461759;09;Raiffeisenbank Mittelrhein -alt-
57470024;63;Deutsche Bank
57470047;63;Deutsche Bank
57650010;00;Kreissparkasse Mayen
57661253;38;Raiffeisenbank -alt-
57662263;38;VR Bank Rhein-Mosel -alt-
57751310;00;Kreissparkasse Ahrweiler
57761591;34;VR Bank RheinAhrEifel
57761599;34;Volksbank RheinAhrEifel (Gf GAA)
57762265;38;Raiffeisenbank Grafschaft-Wachtberg
58520086;99;UniCredit Bank - HypoVereinsbank
58540035;13;Commerzbank
58550130;00;Sparkasse Trier
58560103;38;Volksbank Trier -alt-
58560294;06;Pax-Bank
58561626;38;Volksbank Saarburg -alt-
58561771;38;Raiffeisenbank Mehring-Leiwen -alt-
58564788;38;Volksbank Hochwald-Saarburg -alt-
58570024;63;Deutsche Bank
58570048;63;Deutsche Bank
58580074;76;Commerzbank vormals Dresdner Bank
58590900;91;PSD Bank Trier Ndl der PSD Bank West
58650030;00;Kreissparkasse Bitburg-Prüm
58651240;00;Kreissparkasse Vulkaneifel
58660101;38;Volksbank Trier Eifel
58661901;38;Raiffeisenbank Westeifel -alt-
58662653;38;Raiffeisenbank östl Südeifel -alt-
58691500;38;Volksbank Eifel Mitte -alt-
58751230;00;Sparkasse Mittelmosel-Eifel Mosel Hunsrück
58760954;38;Vereinigte Volksbank Raiffeisenbank -alt-
58761343;38;Raiffeisenbank Zeller Land -alt-
58771224;63;Deutsche Bank
58771242;63;Deutsche Bank
59000000;09;Bundesbank
59010011;09;Postbank Ndl der Deutsche Bank
59010012;09;Postbank Ndl der Deutsche Bank
59010013;09;Postbank Ndl der Deutsche Bank
59010014;09;Postbank Ndl der Deutsche Bank
59010015;09;Postbank Ndl der Deutsche Bank
59010016;09;Postbank Ndl der Deutsche Bank
59010017;09;Postbank Ndl der Deutsche Bank
59010018;09;Postbank Ndl der Deutsche Bank
59010019;09;Postbank Ndl der Deutsche Bank
59010021;09;Postbank Ndl der Deutsche Bank
59010022;09;Postbank Ndl der Deutsche Bank
59010023;09;Postbank Ndl der Deutsche Bank
59010024;09;Postbank Ndl der Deutsche Bank
59010025;09;Postbank Ndl der Deutsche Bank
59010026;09;Postbank Ndl der Deutsche Bank
59010027;09;Postbank Ndl der Deutsche Bank
59010028;09;Postbank Ndl der Deutsche Bank
59010029;09;Postbank Ndl der Deutsche Bank
59010031;09;Postbank Ndl der Deutsche Bank
59010032;09;Postbank Ndl der Deutsche Bank
59010033;09;Postbank Ndl der Deutsche Bank
59010034;09;Postbank Ndl der Deutsche Bank
59010035;09;Postbank Ndl der Deutsche Bank
59010036;09;Postbank Ndl der Deutsche Bank
59010037;09;Postbank Ndl der Deutsche Bank
59010038;09;Postbank Ndl der Deutsche Bank
59010039;09;Postbank Ndl der Deutsche Bank
59010040;09;Postbank Ndl der Deutsche Bank
59010041;09;Postbank Ndl der Deutsche Bank
59010042;09;Postbank Ndl der Deutsche Bank
59010044;09;Postbank Ndl der Deutsche Bank
59010045;09;Postbank Ndl der Deutsche Bank
59010047;09;Postbank Ndl der Deutsche Bank
59010048;09;Postbank Ndl der Deutsche Bank
59010049;09;Postbank Ndl der Deutsche Bank
59010051;09;Postbank Ndl der Deutsche Bank
59010052;09;Postbank Ndl der Deutsche Bank
59010053;09;Postbank Ndl der Deutsche Bank
59010054;09;Postbank Ndl der Deutsche Bank
59010055;09;Postbank Ndl der Deutsche Bank
59010056;09;Postbank Ndl der Deutsche Bank
59010057;09;Postbank Ndl der Deutsche Bank
59010058;09;Postbank Ndl der Deutsche Bank
59010059;09;Postbank Ndl der Deutsche Bank
59010061;09;Postbank Ndl der Deutsche Bank
59010062;09;Postbank Ndl der Deutsche Bank
59010063;09;Postbank Ndl der Deutsche Bank
59010064;09;Postbank Ndl der Deutsche Bank
59010065;09;Postbank Ndl der Deutsche Bank
59010066;24;Postbank Ndl der Deutsche Bank
59010068;09;Postbank Ndl der Deutsche Bank
59010069;09;Postbank Ndl der Deutsche Bank
59010071;09;Postbank Ndl der Deutsche Bank
59010072;09;Postbank Ndl der Deutsche Bank
59010073;09;Postbank Ndl der Deutsche Bank
59010074;09;Postbank Ndl der Deutsche Bank
59010400;32;Saarl Investitionskreditbank
59020090;99;UniCredit Bank - HypoVereinsbank
59020400;09;mediserv Bank
59040000;13;Commerzbank
59050000;27;Landesbank Saar
59050101;E3;Sparkasse Saarbrücken
59051090;21;Stadtsparkasse Völklingen -alt-
59070000;63;Deutsche Bank
59070070;63;Deutsche Bank
59080090;76;Commerzbank vormals Dresdner Bank
59090900;91;PSD Bank RheinNeckarSaar
59092000;06;Vereinigte Volksbank Saarlouis-Losheim-Sulzbach/Saar
59099550;06;Volksbank Nahe-Schaumberg -alt-
59190000;06;Bank 1 Saar
59190200;06;Volksbank Westliche Saar plus -alt-
59251020;00;Kreissparkasse St. Wendel
59252046;C9;Sparkasse Neunkirchen
59291000;06;Unsere Volksbank St. Wendeler Land -alt-
59291200;06;Volks- und Raiffeisenbank Saarpfalz -alt-
59320087;99;UniCredit Bank - HypoVereinsbank
59350110;00;Kreissparkasse Saarlouis
59351040;00;Sparkasse Merzig-Wadern
59390100;06;Volksbank Saarlouis -alt-
59391200;06;Volksbank Überherrn
59392000;06;Volksbank Dillingen -alt-
59392200;06;Volksbank Untere Saar -alt-
59393000;06;levoBank
59450010;00;Kreissparkasse Saarpfalz
59491300;06;VR Bank Saarpfalz -alt-
60000000;09;Bundesbank
60010070;24;Postbank Ndl der Deutsche Bank
60010424;09;Aareal Bank ehem. Filiale Stuttgart
60010700;09;Landeskreditbank Baden-Württemberg Förderbank -alt-
60020030;65;Baden-Württembergische Bank
60020100;09;M.M. Warburg & Co (vormals Schwäbische Bank)
60020290;99;UniCredit Bank - HypoVereinsbank
60030000;A3;Mercedes-Benz Bank
60030100;10;Bankhaus Bauer, Essen
60030200;10;Bankhaus Ellwanger & Geiger
60030600;09;CreditPlus Bank
60030633;09;CreditPlus Bank GF Credit Agricole Deutschland
60030666;09;CreditPlus Bank
60030700;09;AKTIVBANK
60030900;06;Isbank Fil Stuttgart
60031000;00;TRUMPF Financial Services
60033000;09;Wüstenrot Bausparkasse
60035810;06;GSCF Working Capital Bank
60040060;09;Commerzbank CC
60040061;09;Commerzbank CC
60040071;13;Commerzbank
60040075;13;Commerzbank, Filiale Stuttgart 2
60050000;09;Landesbank Baden-Württemberg
60050009;09;ZV Landesbank Baden-Württemberg ISE
60050101;01;Landesbank Baden-Württemberg/Baden-Württembergische Bank
60060000;09;DZ BANK
60060202;09;DZ PRIVATBANK
60060396;10;Volksbank am Württemberg
60062775;10;Echterdinger Bank
60062909;10;Volksbank Strohgäu -alt-
60069017;10;Raiffeisenbank Dellmensingen -alt-
60069066;10;Raiffeisenbank Niedere Alb
60069075;10;Raiffeisenbank Bühlertal
60069147;10;Raiffeisenbank Sondelfingen
60069158;10;Raiffeisenbank Steinheim -alt-
60069206;10;Raiffeisenbank Aidlingen
60069224;10;Genossenschaftsbank Weil im Schönbuch
60069239;10;Bopfinger Bank Sechta-Ries
60069242;10;Raiffeisenbank Stauferland
60069245;10;Raiffeisenbank Bühlertal
60069251;10;Raiffeisenbank Donau-Iller -alt-
60069302;10;Raiffeisenbank Erlenmoos -alt-
60069303;10;Raiffeisenbank Bad Schussenried-Aulendorf -alt-
60069308;10;Raiffeisenbank -alt-
60069315;10;Volksbank Freiberg und Umgebung -alt-
60069336;10;Raiffeisenbank Maitis
60069346;10;VR-Bank Alb-Blau-Donau
60069350;10;Raiffeisenbank Reute-Gaisbeuren
60069355;10;VR-Bank Ehningen-Nufringen
60069378;10;Volksbank Dettenhausen
60069387;10;Dettinger Bank
60069417;10;Raiffeisenbank Kirchheim-Walheim -alt-
60069419;10;Uhlbacher Bank -alt-
60069442;10;Raiffeisenbank Frankenhardt-Stimpfach
60069455;10;Raiffeisenbank Vordersteinenberg -alt-
60069457;10;Raiffeisenbank Ottenbach -alt-
60069462;10;Winterbacher Bank
60069463;10;Raiffeisenbank Geislingen-Rosenfeld
60069476;10;Raiffeisenbank Heidenheimer Alb -alt-
60069485;10;Raiffeisenbank Oberer Wald -alt-
60069505;10;Volksbank Murgtal -alt-
60069517;10;Scharnhauser Bank -alt-
60069527;10;Volksbank Brenztal
60069538;10;Löchgauer Bank -alt-
60069544;10;Raiffeisenbank Westhausen
60069545;10;Nufringer Bank -Raiffeisen- -alt-
60069553;10;Raiffeisenbank Aichhalden-Hardt-Sulgen
60069564;10;Raiffeisenbank Vordere Alb -alt-
60069595;10;Raiffeisenbank Schrozberg-Rot am See
60069639;10;Raiffeisenbank Ingersheim -alt-
60069669;10;Erligheimer Bank -alt-
60069673;10;Abtsgmünder Bank -Raiffeisen- -alt-
60069680;10;Raiffeisenbank Bretzfeld-Neuenstein -alt-
60069685;10;Raiffeisenbank Wangen
60069705;10;Raiffeisenbank Schlat -alt-
60069706;10;Raiffeisenbank -alt-
60069710;09;Raiffeisenbank Gammesfeld
60069714;10;Raiffeisenbank Hohenloher Land
60069727;10;Raiffeisenbank Oberstenfeld -alt-
60069738;10;Volksbank Freiberg und Umgebung -alt-
60069766;10;Volks- und Raiffeisenbank Boll -alt-
60069795;10;Volksbank Freiberg und Umgebung -alt-
60069798;10;Raiffeisenbank Horb -alt-
60069817;10;Raiffeisenbank -alt-
60069832;10;Raiffeisenbank Urbach -alt-
60069842;10;Darmsheimer Bank -alt-
60069858;10;Enztalbank -alt-
60069860;10;Federseebank -alt-
60069876;10;Raiffeisenbank Oberes Gäu Ergenzingen -alt-
60069896;10;Volksbank Freiberg und Umgebung -alt-
60069904;10;VR-Bank Alb -alt-
60069905;10;Volksbank Remseck
60069911;10;Raiffeisenbank
60069926;10;Volksbank Glatten-Wittendorf -alt-
60069927;10;Berkheimer Bank -alt-
60069931;10;Raiffeisenbank
60069950;10;Raiffeisenbank Tüngental
60069976;10;Raiffeisenbank Böllingertal
60070024;63;Deutsche Bank
60070070;63;Deutsche Bank
60070214;63;Postbank/DSL Ndl der Deutsche Bank
60070224;63;Postbank/DSL Ndl der Deutsche Bank
60080000;76;Commerzbank vormals Dresdner Bank
60080055;76;Commerzbank vormals Dresdner Bank Zw 55
60080057;76;Commerzbank vormals Dresdner Bank Gf Zw 57
60080085;09;Commerzbank vormals Dresdner Bank ITGK 2
60080086;09;Commerzbank vormals Dresdner Bank Gf PCC-ITGK 3
60080087;09;Commerzbank vormals Dresdner Bank, PCC DC-ITGK 4
60080088;09;Commerzbank vormals Dresdner Bank, PCC DC-ITGK 5
60089450;09;Commerzbank vormals Dresdner Bank ITGK
60090100;10;Volksbank Stuttgart
60090133;10;Volksbank Stuttgart GAA
60090300;10;Volksbank Zuffenhausen m Zndl Stammheimer VB
60090700;10;SÜDWESTBANK - BAWAG Niederlassung Deutschland
60090800;09;Sparda-Bank Baden-Württemberg
60090900;91;PSD Bank RheinNeckarSaar
60120200;60;ODDO BHF
60120500;09;SozialBank
60133300;09;Openbank Deutschland
60241074;13;Commerzbank
60250010;01;Kreissparkasse Waiblingen
60261329;10;Fellbacher Bank
60261622;10;VR-Bank Weinstadt -alt-
60261818;10;Raiffeisenbank Weissacher Tal -alt-
60262063;10;Korber Bank -alt-
60262693;10;Kerner Volksbank -alt-
60270024;63;Deutsche Bank
60270073;63;Deutsche Bank
60290110;10;Volksbank Rems -alt-
60291120;10;Volksbank Backnang
60320291;99;UniCredit Bank - HypoVereinsbank
60340071;13;Commerzbank Sindelfingen
60350130;01;Kreissparkasse Böblingen
60361923;10;Raiffeisenbank Weissach -alt-
60380002;76;Commerzbank vormals Dresdner Bank
60390000;10;Vereinigte Volksbanken
60390300;10;Volksbank Leonberg-Strohgäu
60391310;10;Volksbank in der Region
60391420;10;VR-Bank Magstadt-Weissach -alt-
60420000;06;Oldenburgische Landesbank AG
60420020;06;Oldenburgische Landesbank AG
60420021;06;Oldenburgische Landesbank AG
60420186;99;UniCredit Bank - HypoVereinsbank
60422000;06;RSB Retail+Service Bank
60440073;13;Commerzbank
60450050;01;Kreissparkasse Ludwigsburg
60460142;10;Volksbank Freiberg und Umgebung -alt-
60462808;10;VR-Bank Asperg-Markgröningen -alt-
60470024;63;Deutsche Bank
60470082;63;Deutsche Bank
60480008;76;Commerzbank vormals Dresdner Bank
60490150;10;Volksbank Ludwigsburg -alt-
60491430;10;VR-Bank Ludwigsburg
60661906;10;Raiffeisenbank Wimsheim-Mönsheim -alt-
60663084;10;Raiffeisenbank im Kreis Calw
60670024;63;Deutsche Bank
60670070;63;Deutsche Bank
61030000;09;Bankhaus Gebr. Martin
61040014;13;Commerzbank
61050000;01;Kreissparkasse Göppingen
61060500;10;Volksbank Göppingen
61070024;63;Deutsche Bank
61070078;63;Deutsche Bank
61080006;76;Commerzbank vormals Dresdner Bank
61091200;10;Volksbank-Raiffeisenbank Deggingen -alt-
61120286;99;UniCredit Bank - HypoVereinsbank
61140071;13;Commerzbank
61150020;01;Kreissparkasse Esslingen-Nürtingen
61161696;10;Volksbank Filder
61170024;63;Deutsche Bank
61170076;63;Deutsche Bank
61180004;76;Commerzbank vormals Dresdner Bank
61190110;10;Volksbank Esslingen -alt-
61191310;10;Volksbank Plochingen
61240048;13;Commerzbank
61261213;10;Raiffeisenbank Teck -alt-
61261339;10;VR Bank Hohenneuffen-Teck -alt-
61262258;10;Genossenschaftsbank Wolfschlugen -alt-
61262345;10;Bernhauser Bank
61281007;76;Commerzbank vormals Dresdner Bank
61290120;10;Volksbank Mittlerer Neckar
61340079;13;Commerzbank
61361722;10;VR-Bank Rosenstein Abtsgmünd
61361975;10;Raiffeisenbank Mutlangen -alt-
61370024;63;Deutsche Bank
61370086;63;Deutsche Bank
61390140;10;Volksbank Schwäbisch Gmünd -alt-
61391410;10;VR Bank Schwäbischer Wald
61420086;99;UniCredit Bank - HypoVereinsbank
61440086;13;Commerzbank
61450050;01;Kreissparkasse Ostalb
61480001;76;Commerzbank vormals Dresdner Bank
61490150;10;VR-Bank Ostalb
61491010;10;VR-Bank Ellwangen
62020000;16;Hoerner-Bank
62040060;13;Commerzbank
62050000;01;Kreissparkasse Heilbronn
62061991;10;Volksbank Sulmtal
62062215;10;Volksbank Beilstein-Ilsfeld-Abstatt
62062643;10;Volksbank Flein-Talheim
62063263;10;VBU Volksbank im Unterland
62070024;63;Deutsche Bank
62070081;63;Deutsche Bank
62080012;76;Commerzbank vormals Dresdner Bank
62090100;10;Volksbank Heilbronn -alt-
62091400;10;Volksbank Brackenheim-Güglingen -alt-
62091600;10;Volksbank Möckmühl
62091800;10;Volksbank Hohenlohe
62220000;09;Bausparkasse Schwäbisch Hall
62240048;13;Commerzbank
62250030;01;Sparkasse Schwäbisch Hall-Crailsheim
62251550;01;Sparkasse Hohenlohekreis
62280012;76;Commerzbank vormals Dresdner Bank
62290110;10;VR Bank Heilbronn Schwäbisch Hall
62291020;10;Crailsheimer Volksbank -alt-
62391420;10;Volksbank Vorbach-Tauber -alt-
63000000;09;Bundesbank
63020086;99;UniCredit Bank - HypoVereinsbank
63040053;13;Commerzbank
63050000;01;Sparkasse Ulm
63061486;10;VR-Bank Langenau-Ulmer Alb -alt-
63070024;63;Deutsche Bank
63070088;63;Deutsche Bank
63080015;76;Commerzbank vormals Dresdner Bank
63080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
63090100;10;Volksbank Ulm-Biberach
63091010;10;Donau-Iller Bank
63091200;10;Volksbank Blaubeuren -alt-
63091300;10;Volksbank Alb
63220090;99;UniCredit Bank - HypoVereinsbank
63240016;13;Commerzbank
63250030;01;Kreissparkasse Heidenheim
63290110;10;Heidenheimer Volksbank
64000000;09;Bundesbank
64020186;99;UniCredit Bank - HypoVereinsbank
64040033;13;Commerzbank
64040045;13;Commerzbank
64050000;01;Kreissparkasse Reutlingen
64061854;10;VR Bank Tübingen -alt-
64070024;63;Deutsche Bank
64070085;63;Deutsche Bank
64070215;63;Postbank/DSL Ndl der Deutsche Bank
64070224;63;Postbank/DSL Ndl der Deutsche Bank
64080014;76;Commerzbank vormals Dresdner Bank
64090100;10;Volksbank Reutlingen -alt-
64091200;10;Volksbank Ermstal-Alb
64091300;10;Volksbank Münsingen
64140036;13;Commerzbank Tübingen
64150020;01;Kreissparkasse Tübingen
64161397;10;Volksbank Raiffeisenbank AmmerGäu
64161608;10;Raiffeisenbank Härten -alt-
64161956;10;Volksbank Mössingen -alt-
64163225;10;Volksbank Hohenzollern-Balingen -alt-
64180014;76;Commerzbank vormals Dresdner Bank
64190110;10;Volksbank Tübingen -alt-
64191030;10;Volksbank Nagoldtal -alt-
64191700;10;Volksbank Horb -alt-
64240048;13;Commerzbank
64240071;13;Commerzbank
64250040;01;Kreissparkasse Rottweil
64251060;01;Kreissparkasse Freudenstadt
64261363;10;Volksbank Baiersbronn Murgtal -alt-
64261626;10;Murgtalbank Mitteltal - Obertal -alt-
64261853;10;Volksbank Nordschwarzwald -alt-
64262408;10;VR-Bank Dornstetten-Horb -alt-
64290120;10;Volksbank Rottweil
64291010;10;Volksbank Nordschwarzwald
64291420;10;Volksbank Deisslingen
64292020;10;Volksbank Schwarzwald-Neckar -alt-
64292310;10;Volksbank Trossingen
64350070;01;Kreissparkasse Tuttlingen
64361359;10;Raiffeisenbank Donau-Heuberg
64380011;76;Commerzbank vormals Dresdner Bank
64390130;10;Volksbank Schwarzwald-Donau-Neckar
65020186;99;UniCredit Bank - HypoVereinsbank
65040073;13;Commerzbank
65050110;01;Kreissparkasse Ravensburg
65061219;10;Raiffeisenbank Aulendorf -alt-
65062577;10;VR Bank Ravensburg-Weingarten -alt-
65063086;10;Raiffeisenbank Bad Saulgau
65070024;63;Deutsche Bank
65070084;63;Deutsche Bank
65080009;76;Commerzbank vormals Dresdner Bank
65091040;10;Volksbank Allgäu-Oberschwaben
65091300;10;Bad Waldseer Bank -alt-
65091600;10;Volksbank Weingarten -alt-
65092010;10;Volksbank Allgäu-West -alt-
65092200;10;Volksbank Altshausen -alt-.
65093020;10;VR Bank Donau-Oberschwaben
65110200;71;Internationales Bankhaus Bodensee
65140072;13;Commerzbank
65161497;10;Genossenschaftsbank Meckenbeuren -alt-
65162832;10;Raiffeisenbank Oberteuringen-Meckenbeuren
65180005;76;Commerzbank vormals Dresdner Bank
65190110;10;Volksbank Friedrichshafen -alt-
65191500;10;Volksbank Bodensee-Oberschwaben
65340004;13;Commerzbank
65341204;13;Commerzbank
65351050;01;Hohenz Landesbank Kreissparkasse Sigmaringen
65351260;01;Sparkasse Zollernalb
65361469;10;Volksbank Heuberg -alt-
65361898;10;VR Bank Heuberg-Winterlingen -alt-
65361989;10;Onstmettinger Bank
65362499;10;Raiffeisenbank Geislingen-Rosenfeld
65370024;63;Deutsche Bank
65370075;63;Deutsche Bank
65380003;76;Commerzbank vormals Dresdner Bank
65390120;10;Volksbank Zollernalb
65391210;10;Volksbank Balingen -alt-
65392030;10;Volksbank Tailfingen -alt-
65440087;13;Commerzbank
65450070;01;Kreissparkasse Biberach
65462231;10;Raiffeisenbank Illertal -alt-
65491320;10;Volksbank Raiffeisenbank Laupheim-Illertal -alt-
65491510;10;VR Bank Riedlingen-Federsee -alt-
66000000;09;Bundesbank
66010075;24;Postbank Ndl der Deutsche Bank
66010200;09;Deutsche Bausparkasse Badenia
66010700;09;Landeskreditbank Baden-Württemberg Förderbank
66020020;65;Baden-Württembergische Bank
66020286;99;UniCredit Bank - HypoVereinsbank
66020500;09;SozialBank
66020566;09;SozialBank
66030600;06;Isbank eh Filiale Mannheim
66040018;13;Commerzbank
66040026;13;Commerzbank/Kreditcenter Badenia
66050000;09;Landesbank Baden-Württemberg
66050101;00;Sparkasse Karlsruhe
66051220;00;Sparkasse Ettlingen -alt-
66060000;09;DZ BANK
66060300;06;Spar- und Kreditbank -alt-
66061407;06;Spar- und Kreditbank
66061724;06;Volksbank Stutensee-Weingarten -alt-
66062138;06;Spar- und Kreditbank Hardt -alt-
66062366;06;Raiffeisenbank Hardt-Bruhrain
66069103;06;Raiffeisenbank Elztal
66069104;06;Spar- und Kreditbank -alt-
66069342;06;Volksbank Krautheim -alt-
66070004;63;Deutsche Bank
66070024;63;Deutsche Bank
66070213;63;Postbank/DSL Ndl der Deutsche Bank
66070224;63;Postbank/DSL Ndl der Deutsche Bank
66080052;76;Commerzbank vormals Dresdner Bank
66090800;B3;BBBank
66090900;91;PSD Bank Karlsruhe-Neustadt
66091200;06;Volksbank Ettlingen
66190000;06;Volksbank pur
66240002;13;Commerzbank
66250030;00;Sparkasse Baden-Baden Gaggenau
66251434;00;Sparkasse Bühl
66261092;06;Spar- und Kreditbank
66261416;06;Raiffeisenbank Altschweier
66270001;63;Deutsche Bank
66270024;63;Deutsche Bank
66280053;76;Commerzbank vormals Dresdner Bank
66290000;06;Volksbank Baden-Baden Rastatt -alt-
66291300;06;Volksbank Achern -alt-
66291400;06;Volksbank Bühl
66340018;13;Commerzbank
66350036;03;Sparkasse Kraichgau Bruchsal-Bretten-Sinsheim
66391200;06;Volksbank Bruchsal-Bretten -alt-
66391600;06;Volksbank Bruhrain-Kraich-Hardt -alt-
66432700;09;Yapi Kredi Bank Deutschland
66440084;13;Commerzbank
66450050;03;Sparkasse Offenburg/Ortenau
66451346;03;Sparkasse Gengenbach -alt-
66451548;03;Sparkasse Kinzigtal
66451862;03;Sparkasse Hanauerland
66452776;03;Sparkasse Wolfach
66470024;63;Deutsche Bank
66470035;63;Deutsche Bank
66490000;06;Volksbank - Die Gestalterbank
66491800;06;Volksbank Bühl Fil Kehl
66492600;06;Volksbank Appenweier-Urloffen Appenweier -alt-
66492700;06;Volksbank Mittlerer Schwarzwald
66550070;00;Sparkasse Rastatt-Gernsbach
66562053;06;Raiffeisenbank Südhardt Durmersheim
66562300;06;VR-Bank in Mittelbaden
66640035;13;Commerzbank
66650085;06;Sparkasse Pforzheim Calw
66661244;06;Raiffeisenbank Bauschlott -alt-
66661329;06;Raiffeisenbank Kieselbronn
66661454;42;VR Bank im Enzkreis -alt-
66662155;06;Raiffeisenbank Ersingen
66662220;06;Volksbank Stein Eisingen -alt-
66670006;63;Deutsche Bank
66670024;63;Deutsche Bank
66680013;76;Commerzbank vormals Dresdner Bank
66690000;43;Volksbank Pforzheim -alt-
66692300;06;VR Bank Enz plus -alt-
66762332;06;Raiffeisenbank Kraichgau -alt-
66762433;06;Raiffeisenbank Neudenau-Stein-Herbolzheim -alt-
67020190;99;UniCredit Bank - HypoVereinsbank
67040031;13;Commerzbank
67040060;09;Commerzbank CC
67040061;09;Commerzbank CC
67040085;13;Commerzbank, Gf Web-K
67050505;06;Sparkasse Rhein Neckar Nord
67051203;00;Sparkasse Hockenheim
67060031;06;Volksbank Sandhofen
67070010;63;Deutsche Bank
67070024;63;Deutsche Bank
67080050;76;Commerzbank vormals Dresdner Bank
67080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
67080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 3
67089440;09;Commerzbank vormals Dresdner Bank ITGK
67090000;06;VR Bank Rhein-Neckar
67092300;06;Volksbank Kurpfalz
67220286;99;UniCredit Bank - HypoVereinsbank
67230000;92;MLP Banking
67230001;92;MLP Banking Zw CS
67240039;13;Commerzbank
67250020;06;Sparkasse Heidelberg
67262243;06;Raiffeisenbank Baiertal
67262550;06;Volksbank Rot
67270003;63;Deutsche Bank
67270024;63;Deutsche Bank
67280051;76;Commerzbank vormals Dresdner Bank
67290000;06;Heidelberger Volksbank -alt-
67290100;06;Volksbank Kurpfalz -alt-
67291700;06;Volksbank Heidelberg-Neckartal
67291900;06;Volksbank Kraichgau -alt-
67292200;06;Volksbank Kraichgau
67352565;00;Sparkasse Tauberfranken
67390000;06;Ihre Volksbank Neckar Odenwald Main Tauber
67450048;00;Sparkasse Neckartal-Odenwald
67460041;06;Volksbank Mosbach -alt-
67461424;06;Volksbank Franken
67461733;06;Volksbank Kirnau-Krautheim
67462368;06;Volksbank Limbach
68000000;09;Bundesbank
68020186;99;UniCredit Bank - HypoVereinsbank
68030000;32;Bankhaus E. Mayer
68040007;13;Commerzbank
68050101;01;Sparkasse Freiburg-Nördlicher Breisgau
68051004;00;Sparkasse Hochschwarzwald
68051207;00;Sparkasse Bonndorf-Stühlingen
68052230;00;Sparkasse St. Blasien
68052328;00;Sparkasse Staufen-Breisach
68052863;00;Sparkasse Schönau-Todtnau -alt-
68061505;06;Volksbank Breisgau-Markgräflerland
68062105;06;Raiffeisenbank Denzlingen-Sexau
68062730;06;Raiffeisenbank Wyhl
68063479;06;Raiffeisenbank Kaiserstuhl
68064222;06;Raiffeisenbank im Breisgau
68070024;63;Deutsche Bank
68070030;63;Deutsche Bank
68070212;63;Postbank/DSL Ndl der Deutsche Bank
68070224;63;Postbank/DSL Ndl der Deutsche Bank
68080030;76;Commerzbank vormals Dresdner Bank
68080031;76;Commerzbank vormals Dresdner Bank Zw Münsterstraße
68080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
68080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
68090000;06;Volksbank Freiburg
68090900;91;PSD Bank RheinNeckarSaar
68091900;06;Volksbank Müllheim -alt-
68092000;06;Volksbank Breisgau Nord
68092300;06;Volksbank Staufen
68270024;63;Deutsche Bank
68270033;63;Deutsche Bank
68290000;06;Volksbank Lahr
68340058;13;Commerzbank
68350048;00;Sparkasse Lörrach-Rheinfelden
68351557;00;Sparkasse Wiesental
68351865;00;Sparkasse Markgräflerland
68370024;63;Deutsche Bank
68370034;63;Deutsche Bank
68390000;06;Volksbank Dreiländereck
68391500;06;VR Bank -alt-
68452290;00;Sparkasse Hochrhein
68462427;06;Volksbank Klettgau-Wutöschingen
68490000;06;Volksbank Rhein-Wehra -alt-
68492200;06;Volksbank Hochrhein
69020190;99;UniCredit Bank - HypoVereinsbank
69040045;13;Commerzbank
69050001;00;Sparkasse Bodensee
69051410;00;Bezirkssparkasse Reichenau
69051620;00;Sparkasse Pfullendorf-Meßkirch
69051725;00;Sparkasse Salem-Heiligenberg
69061800;06;Volksbank Überlingen
69070024;63;Deutsche Bank
69070032;63;Deutsche Bank
69091200;06;Hagnauer Volksbank
69091600;06;Volksbank Pfullendorf
69220186;99;UniCredit Bank - HypoVereinsbank
69240075;13;Commerzbank
69250035;00;Sparkasse Hegau-Bodensee
69251445;00;Sparkasse Engen-Gottmadingen
69251755;00;Sparkasse Stockach -alt-
69270024;63;Deutsche Bank
69270038;63;Deutsche Bank
69280035;76;Commerzbank vormals Dresdner Bank
69290000;06;Volksbank Hegau -alt-
69291000;06;Volksbank -alt-
69362032;06;Volksbank Meßkirch -alt-
69400000;09;Bundesbank
69440007;13;Commerzbank Villingen u Schwenningen
69440060;09;Commerzbank CC
69450065;03;Sparkasse Schwarzwald-Baar
69470024;63;Deutsche Bank
69470039;63;Deutsche Bank
69490000;06;Volksbank Schwarzwald Baar Hegau -alt-
69491700;06;Volksbank Triberg -alt-
70000000;09;Bundesbank
70010080;24;Postbank Ndl der Deutsche Bank
70010424;09;Aareal Bank ehem. Filiale München
70010500;09;Deutsche Pfandbriefbank
70010555;01;Deutsche Pfandbriefbank
70010570;09;Deutsche Pfandbriefbank
70010800;11;Middle East Bank, Munich Branch
70011200;17;Bank Vontobel Europe
70011400;09;BfW - Bank für Wohnungswirtschaft
70011500;09;SIEMENS BANK
70011600;06;TEN31 Bank
70011900;10;VERIFONE PAYMENTS
70012000;09;UniCredit Family Financing Bank, Ndl der UniCredit
70012300;17;V-Bank
70012600;06;Südtiroler Sparkasse Niederlassung München
70012700;09;VZ VermögensZentrum Bank
70012900;09;IBAN FIRST, Zweigniederlassung München
70013000;67;FNZ Bank
70013010;67;FNZ Bank
70013300;09;Raiffeisen-Landesbank Steiermark, Niederlassung München
70013400;09;IC Cash Services
70013500;06;Bankhaus Herzogpark
70015000;09;transact Elektronische Zahlungssysteme
70015015;09;transact Elektronische Zahlungssysteme
70015025;09;transact Elektronische Zahlungssysteme
70015035;09;transact Elektronische Zahlungssysteme
70017000;09;PayCenter
70020270;95;UniCredit Bank - HypoVereinsbank
70020300;09;BNP Paribas NL Deutschland
70020500;09;SozialBank
70020570;09;SozialBank
70020800;09;INTESA SANPAOLO
70021180;99;UniCredit Bank - HypoVereinsbank
70022424;09;Scalable Capital Bank
70025175;99;UniCredit Bank - HypoVereinsbank
70030300;09;Bankhaus Reuschel & Co -alt-
70030400;10;Merck Finck A Quintet Private Bank
70031000;00;Bankhaus Ludwig Sperrer
70032500;09;St.Galler Kantonalbank Deutschland
70033100;09;Baader Bank
70035000;61;Oldenburgische Landesbank AG
70040041;13;Commerzbank
70040045;13;Commerzbank, Filiale München 2
70040048;13;Commerzbank GF-M48
70040060;09;Commerzbank Gf 860
70040061;09;Commerzbank Gf 861
70040062;09;Commerzbank CC
70040063;09;Commerzbank CC
70040070;09;Commerzbank, CC SP
70045050;13;Commerzbank Service-BZ
70050000;09;Bayerische Landesbank
70051003;A3;Sparkasse Freising Moosburg
70051540;00;Sparkasse Dachau
70051995;00;Kreis- und Stadtsparkasse Erding-Dorfen
70052060;00;Sparkasse Landsberg-Dießen
70053070;00;Sparkasse Fürstenfeldbruck
70054306;00;Sparkasse Bad Tölz-Wolfratshausen
70070010;63;Deutsche Bank
70070024;63;Deutsche Bank
70070324;63;Postbank/DSL Ndl der Deutsche Bank
70070362;63;Postbank/DSL Ndl der Deutsche Bank
70080000;76;Commerzbank vormals Dresdner Bank
70080056;76;Commerzbank vormals Dresdner Bank Zw 56
70080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
70080085;09;Commerzbank vormals Dresdner Bank Gf PCC DCC-ITGK 3
70080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 4
70080087;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 5
70080088;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 6
70089470;09;Commerzbank vormals Dresdner Bank ITGK
70089472;09;Commerzbank vormals Dresdner Bank ITGK
70090100;88;Hausbank München
70090124;10;Hausbank München
70090500;09;Sparda-Bank München
70091500;88;Volksbank Raiffeisenbank Dachau
70091510;88;Volksbank Raiffeisenbank Dachau (Gf GAA)
70091600;88;VR-Bank Landsberg-Ammersee
70091900;88;VR-Bank Erding -alt-
70093200;88;VR Bank Starnberg-Zugspitze
70093400;88;VR-Bank Ismaning Hallbergmoos Neufahrn
70110088;09;Postbank Ndl der Deutsche Bank
70110500;09;Münchener Hypothekenbank
70120100;09;State Street Bank International
70120400;00;BNP Paribas Niederlassung Deutschland
70120500;D2;CACEIS Bank, Germany Branch
70120600;09;Airbus Bank
70120700;00;Oberbank Ndl Deutschland
70130800;88;MERKUR PRIVATBANK
70133300;09;Openbank Deutschland
70150000;00;Stadtsparkasse München
70160000;09;DZ BANK
70163370;88;Volksbank Raiffeisenbank Fürstenfeldbruck
70166486;88;VR Bank München Land
70169132;88;Raiffeisenbank Griesstätt-Halfing
70169165;88;Raiffeisenbank Chiemgau-Nord - Obing
70169168;88;VR-Bank Chiemgau-Süd -alt-
70169186;88;Raiffeisenbank Pfaffenhofen a d Glonn
70169190;88;Raiffeisenbank Tattenhausen-Großkarolinenfeld -alt-
70169191;88;Raiffeisenbank Rupertiwinkel
70169195;88;Raiffeisenbank Trostberg-Traunreut -alt-
70169310;88;Alxing-Brucker Genossenschaftsbank
70169331;88;Raiffeisenbank südöstl. Starnberger See -alt-
70169333;88;Raiffeisenbank Beuerberg-Eurasburg
70169351;88;Raiffeisenbank Lechrain
70169356;88;Raiffeisenbank Erding -alt-
70169382;88;Raiffeisenbank Gilching
70169383;88;Raiffeisenbank Gmund am Tegernsee
70169388;88;Raiffeisenbank Haag-Gars-Maitenbeth
70169402;88;Raiffeisenbank Höhenkirchen und Umgebung -alt-
70169410;88;Raiffeisenbank Holzkirchen-Otterfing
70169413;88;Raiffeisenbank Singoldtal
70169450;88;Raiffeisen-Volksbank Ebersberg
70169459;88;Raiffeisenbank
70169460;88;Raiffeisenbank Westkreis Fürstenfeldbruck
70169464;88;Genossenschaftsbank München
70169465;88;Raiffeisenbank München-Nord
70169466;88;Raiffeisenbank München-Süd
70169470;88;Raiffeisenbank München-Süd Gf GA
70169474;88;Raiffbk Neumarkt-St. Veit - Niederbergkirchen -alt-
70169476;88;Raiffeisenbank -alt-
70169509;88;Raiffeisenbank Pfaffenwinkel
70169521;88;Raiffeisenbank Raisting -alt-
70169524;88;Bankhaus RSA -alt-
70169530;88;Raiffeisenbank Neumarkt-St. Veit - Reischach
70169538;88;Raiffeisenbank St. Wolfgang-Schwindkirchen -alt-
70169541;88;Raiffeisenbank Lech-Ammersee -alt-
70169543;88;Raiffeisenbank Isar-Loisachtal
70169558;88;Raiffeisenbank Steingaden
70169566;88;VR-Bank Taufkirchen-Dorfen
70169568;88;Raiffeisenbank Taufkirchen-Oberneukirchen
70169571;88;Raiffeisenbank Tölzer Land -alt-
70169575;88;Raiffeisenbank
70169576;88;Raiffeisen-Volksbank Tüßling-Unterneukirchen
70169585;88;Raiffeisenbank Unterschleißheim-Haimhn -alt-
70169598;88;Raiffeisenbank im Oberland
70169599;88;Raiffeisenbank Weil u Umgebung -alt-
70169602;88;Raiffeisenbank Weilheim -alt-
70169605;88;VR-Bank Erding
70169614;88;Freisinger Bank Volksbank-Raiffeisenbank
70169619;88;Raiffeisenbank Zorneding -alt-
70169653;88;Raiffeisenbank Aiglsbach -alt-
70169693;88;Raiffeisenbank Hallertau
70190000;88;Münchner Bank
70190010;88;Münchner Bank
70220000;09;LfA Förderbank Bayern
70220200;60;ODDO BHF
70220300;09;BMW Bank
70220900;61;Wüstenrot Bausparkasse
70230600;06;Isbank Filiale München
70250150;00;Kreissparkasse München Starnberg Ebersberg
70320090;99;UniCredit Bank - HypoVereinsbank
70321194;99;UniCredit Bank - HypoVereinsbank
70322192;99;UniCredit Bank - HypoVereinsbank
70350000;00;Kreissparkasse Garmisch-Partenkirchen -alt-
70351030;00;Sparkasse Oberland
70362595;88;Raiffeisenbank Wallgau-Krün
70380006;76;Commerzbank vormals Dresdner Bank
70390000;88;VR-Bank Werdenfels -alt-
70390010;88;VR-Bank Werdenfels
70391800;88;Volksbank-Raiffeisenbank Penzberg -alt-
71020072;99;UniCredit Bank - HypoVereinsbank
71021270;99;UniCredit Bank - HypoVereinsbank
71022182;99;UniCredit Bank - HypoVereinsbank
71023173;99;UniCredit Bank - HypoVereinsbank
71050000;00;Sparkasse Berchtesgadener Land
71052050;00;Kreissparkasse Traunstein-Trostberg
71061009;88;VR meine Raiffeisenbank -alt-
71062802;88;Raiffeisenbank
71090000;88;Volksbank Raiffeisenbank Oberbayern Südost
71120077;99;UniCredit Bank - HypoVereinsbank
71120078;99;UniCredit Bank - HypoVereinsbank
71121176;99;UniCredit Bank - HypoVereinsbank
71122183;99;UniCredit Bank - HypoVereinsbank
71140041;13;Commerzbank Rosenheim
71141041;13;Commerzbank
71142041;13;Commerzbank
71150000;00;Sparkasse Rosenheim-Bad Aibling
71151020;00;Sparkasse Altötting-Mühldorf
71152570;00;Kreissparkasse Miesbach-Tegernsee
71152680;00;Kreis- und Stadtsparkasse Wasserburg
71160000;88;meine Volksbank Raiffeisenbank
71160161;88;VR Bank Rosenheim-Chiemsee -alt-
71161964;88;Volksbank-Raiffeisenbank Chiemsee -alt-
71162355;88;Raiffeisenbank Oberaudorf
71162804;88;Raiffeisenbank Aschau-Samerberg
71165150;88;Raiffeisenbank Mangfalltal -alt-
71180005;76;Commerzbank vormals Dresdner Bank
71190000;88;Volksbank Rosenheim -alt-
71191000;88;VR-Bank Burghausen-Mühldorf -alt-
72000000;09;Bundesbank
72012300;26;BTV Vier Länder Bank, Zweigniederlassung Deutschland
72020070;99;UniCredit Bank - HypoVereinsbank
72021271;99;UniCredit Bank - HypoVereinsbank
72021876;99;UniCredit Bank - HypoVereinsbank
72030014;00;Fürst Fugger Privatbank
72030227;00;Bankhaus Anton Hafner
72030260;09;Bankhaus Anton Hafner (Gf PayCenter)
72040046;13;Commerzbank
72050000;00;Stadtsparkasse Augsburg
72050101;00;Kreissparkasse Augsburg -alt-
72051210;00;Sparkasse Altbayern
72051840;00;Sparkasse Günzburg-Krumbach -alt-
72062152;88;VR-Bank Handels- und Gewerbebank
72069002;88;Raiffeisenbank Adelzhausen-Sielenbach -alt-
72069005;88;Raiffeisenbank Lech-Donau
72069034;88;Raiffeisenbank Bissingen -alt-
72069036;88;Raiffeisenbank Bobingen
72069043;88;VR-Bank Donau-Mindel
72069105;88;Raiffeisenbank
72069113;88;Raiffeisenbank Aschberg -alt-
72069119;88;Raiffeisenbank Ichenhausen
72069123;88;Raiffeisenbank Jettingen-Scheppach -alt-
72069126;88;Raiffeisenbank Mittelschwaben
72069132;88;Raiffeisenbank Krumbach/Schwaben -alt-
72069135;88;Raiffeisenbank Stauden -alt-
72069155;88;Raiffeisenbank Wittelsbacher Land
72069179;88;Raiffeisenbank Unteres Zusamtal
72069181;88;Raiffeisenbank -alt-
72069193;88;Raiffeisenbank
72069209;88;Raiffeisenbank -alt-
72069220;88;Raiffeisenbank Schwabmünchen-Stauden
72069235;88;Raiffeisenbank
72069263;88;Raiffeisenbank Wittislingen -alt-
72069274;88;Raiffeisenbank Augsburger Land West
72069308;88;Raiffeisen-Volksbank Wemding -alt-
72069329;88;Raiffeisen-Volksbank Ries
72069736;88;Raiffeisenbank Schwaben Mitte
72069789;88;Raiffeisenbank Pfaffenhausen
72070001;63;Deutsche Bank
72070024;63;Deutsche Bank
72070324;63;Postbank/DSL Ndl der Deutsche Bank
72070365;63;Postbank/DSL Ndl der Deutsche Bank
72080001;76;Commerzbank vormals Dresdner Bank
72090000;88;VR Bank Augsburg-Ostallgäu
72090500;09;Sparda-Bank Augsburg
72090900;91;PSD Bank München
72091800;10;Volksbank Günzburg -alt-
72120078;99;UniCredit Bank - HypoVereinsbank
72122181;99;UniCredit Bank - HypoVereinsbank
72140052;13;Commerzbank
72150000;00;Sparkasse Ingolstadt Eichstätt
72151340;00;Sparkasse Eichstätt -alt-
72151650;00;Sparkasse Pfaffenhofen
72151880;00;Stadtsparkasse Schrobenhausen -alt-
72152070;00;Sparkasse Neuburg-Rain -alt-
72160818;88;Volksbank Raiffeisenbank Bayern Mitte
72169013;88;Raiffeisenbank Aresing-Hörzhausen-Schiltberg -alt-
72169080;88;Raiffeisenbank Aresing-Gerolsbach
72169218;88;Schrobenhausener Bank
72169246;88;Raiffeisenbank Schrobenhausener Land
72169380;88;Raiffeisenbank Beilngries -alt-
72169745;88;Raiffeisenbank Ehekirchen-Oberhausen -alt-
72169756;88;VR Bank Neuburg-Rain
72169764;88;Raiffeisenbank Donaumooser Land -alt-
72169812;88;Raiffeisenbank im Donautal
72169831;88;Raiffeisenbank Riedenburg-Lobsing -alt-
72170007;63;Deutsche Bank
72170024;63;Deutsche Bank
72170324;63;Postbank/DSL Ndl der Deutsche Bank
72170363;63;Postbank/DSL Ndl der Deutsche Bank
72180002;76;Commerzbank vormals Dresdner Bank
72220074;99;UniCredit Bank - HypoVereinsbank
72223182;99;UniCredit Bank - HypoVereinsbank
72250000;00;Sparkasse Nördlingen -alt-
72250160;00;Sparkasse Donauwörth -alt-
72251520;A3;Sparkasse Nordschwaben
72261754;88;Raiffeisenbank Rain am Lech -alt-
72262401;88;Raiffeisen-Volksbank Dillingen -alt-
72290100;88;Raiffeisen-Volksbank Donauwörth
73050000;00;Sparkasse Neu-Ulm-Illertissen
73061191;88;VR-Bank Neu-Ulm
73120075;99;UniCredit Bank - HypoVereinsbank
73140046;13;Commerzbank Memmingen
73150000;00;Sparkasse Schwaben-Bodensee
73160000;88;Genossenschaftsbank Unterallgäu
73180011;76;Commerzbank vormals Dresdner Bank
73190000;88;VR-Bank Memmingen
73311600;09;Hypo Vorarlberg Bank
73320073;99;UniCredit Bank - HypoVereinsbank
73321177;99;UniCredit Bank - HypoVereinsbank
73322380;99;UniCredit Bank - HypoVereinsbank
73331700;09;Gabler-Saliter Bankgeschäft
73340046;13;Commerzbank Kempten Allgäu
73350000;00;Sparkasse Allgäu
73369264;88;Raiffeisenbank im Allgäuer Land
73369821;88;VR SüdBank
73369823;88;Raiffeisenbank Westallgäu -alt-
73369826;88;Volksbank
73369851;88;Raiffeisenbank Aitrang-Ruderatshofen
73369854;88;Raiffeisenbank Fuchstal-Denklingen -alt-
73369859;88;Raiffeisenbank Bidingen -alt-
73369871;88;Raiffeisenbank Baisweil-Eggenthal-Friesenried
73369902;88;Raiffeisenbank Kempten -alt-
73369918;88;Raiffeisenbank Kirchweihtal
73369920;88;VR Bank Kempten-Oberallgäu
73369933;88;Raiffeisenbank Südliches Ostallgäu
73369936;88;Raiffeisenbank Seeg -alt-
73369954;88;Raiffeisenbank Wald-Görisried
73370008;63;Deutsche Bank
73370024;63;Deutsche Bank
73380004;76;Commerzbank vormals Dresdner Bank
73390000;88;Allgäuer Volksbank Kempten-Sonthofen
73392000;88;Volksbank Immenstadt
73420071;99;UniCredit Bank - HypoVereinsbank
73421478;99;UniCredit Bank - HypoVereinsbank
73440048;13;Commerzbank
73450000;00;Kreis- und Stadtsparkasse Kaufbeuren -alt-
73451450;00;Kreissparkasse Schongau -alt-
73480013;76;Commerzbank vormals Dresdner Bank
74020074;99;UniCredit Bank - HypoVereinsbank
74020100;60;Raiffeisenlandesbank Oberösterreich Ndl Deutschland
74020150;60;Raiffeisenlandesbank Oberösterreich - Gf  interne Zwecke
74040082;13;Commerzbank Passau
74050000;00;Sparkasse Passau
74051230;00;Sparkasse Freyung-Grafenau
74061101;88;Raiffeisenbank Goldener Steig - Dreisessel
74061564;88;Raiffeisenbank Unteres Inntal
74061670;88;Raiffeisenbank Ortenburg-Kirchberg
74061813;88;VR-Bank Rottal-Inn
74062490;88;VR-Bank Vilshofen-Pocking
74062786;88;Raiffeisenbank i Lkr Passau-Nord
74064593;88;Raiffeisenbank
74065782;88;Raiffeisenbank Salzweg-Thyrnau -alt-
74066749;88;Raiffeisenbank Südl. Bayerischer Wald -alt-
74069744;88;Raiffeisenbank
74069752;88;Raiffeisenbank Hohenau-Mauth -alt-
74069758;88;Raiffeisenbank Kirchberg v. Wald -alt-
74069768;88;Raiffeisenbank am Dreisessel -alt-
74090000;88;VR-Bank Passau
74120071;99;UniCredit Bank - HypoVereinsbank
74131000;09;TEBA Kreditbank
74140048;13;Commerzbank
74150000;00;Sparkasse Deggendorf
74151450;00;Sparkasse Regen-Viechtach
74160025;88;Raiffeisenbank Deggendorf-Plattling-Sonnenwald
74161608;88;Raiffeisenbank Hengersberg-Schöllnach
74164149;88;VR-Bank -alt-
74165013;88;Raiffeisenbank Sonnenwald -alt-
74180009;76;Commerzbank vormals Dresdner Bank
74190000;88;VR GenoBank DonauWald
74191000;88;VR-Bank Landau-Mengkofen
74220075;99;UniCredit Bank - HypoVereinsbank
74221170;99;UniCredit Bank - HypoVereinsbank
74240062;13;Commerzbank Straubing
74250000;00;Sparkasse Niederbayern-Mitte
74251020;00;Sparkasse im Landkreis Cham
74260110;88;Raiffeisenbank Straubing
74261024;88;Raiffeisenbank Chamer Land
74290000;88;VR-Bank Ostbayern-Mitte
74290100;98;CB Bank
74320073;99;UniCredit Bank - HypoVereinsbank
74340077;13;Commerzbank
74350000;11;Sparkasse Landshut
74351430;00;Sparkasse Rottal-Inn
74351740;10;Stadt- und Kreissparkasse Moosburg -alt-
74361211;88;Raiffeisenbank Arnstorf
74362663;88;Raiffeisenbank Landshuter Land
74364689;88;Raiffeisenbank Pfeffenhausen-Rottenburg-Wildenberg -alt-
74369068;88;Raiffeisenbank Hofkirchen-Bayerbach
74369088;88;Raiffeisenbank Geiselhöring-Pfaffenberg
74369130;88;Raiffeisenbank Parkstetten
74369146;88;Raiffeisenbank Rattiszell-Konzell
74369656;88;Raiffeisenbank Essenbach -alt-
74369662;88;Raiffeisenbank Buch-Eching
74369704;88;Raiffeisenbank Mengkofen-Loiching -alt-
74380007;76;Commerzbank vormals Dresdner Bank
74390000;88;VR-Bank Landshut -alt-
74391400;88;VR-Bank Rottal-Inn
74392300;88;VR-Bank Landshut-Isar-Vils
75000000;09;Bundesbank
75020073;99;UniCredit Bank - HypoVereinsbank
75021174;99;UniCredit Bank - HypoVereinsbank
75040062;13;Commerzbank Regensburg
75050000;00;Sparkasse Regensburg
75051040;00;Sparkasse im Landkreis Schwandorf
75051565;00;Kreissparkasse Kelheim
75060150;88;Raiffeisenbank Regensburg-Wenzenbach
75061168;88;Raiffeisenbank Schwandorf-Nittenau -alt-
75061851;88;Raiffeisenbank Regenstauf
75062026;88;Raiffeisenbank Oberpfalz Süd
75069014;88;Raiffeisenbank Kreis Kelheim
75069015;88;Raiffeisenbank Bad Gögging -alt-
75069020;88;Raiffeisenbank Bruck -alt-
75069038;88;Raiffeisenbank Falkenstein-Wörth
75069050;88;Raiffeisenbank Grafenwöhr-Kirchenthumbach -alt-
75069055;88;Raiffeisenbank Alteglofsheim-Hagelstadt
75069061;88;Raiffeisenbank im Oberpfälzer Jura
75069078;88;Raiffeisenbank Sinzing
75069081;88;Raiffeisenbank Bad Kötzting
75069094;88;Raiffeisenbank Parsberg-Velburg -alt-
75069110;88;Raiffeisenbank Eschlkam-Lam-Lohberg-Neukirchen b Hl Blut
75069171;88;VR Bank Mittlere Oberpfalz
75070013;63;Deutsche Bank
75070024;63;Deutsche Bank
75080003;76;Commerzbank vormals Dresdner Bank
75090000;88;Volksbank Raiffeisenbank Regensburg-Schwandorf
75090300;88;LIGA Bank
75090500;09;Sparda-Bank Ostbayern
75090900;91;VR Bank Niederbayern-Oberpfalz
75091400;88;VR Bank Burglengenfeld -alt-
75220070;99;UniCredit Bank - HypoVereinsbank
75240000;13;Commerzbank
75250000;00;Sparkasse Amberg-Sulzbach
75261700;88;Raiffeisenbank Sulzbach-Rosenberg -alt-
75290000;88;VR Bank Amberg-Sulzbach
75320075;99;UniCredit Bank - HypoVereinsbank
75340090;13;Commerzbank
75350000;00;Sparkasse Nördliche Oberpfalz
75351960;00;Vereinigte Sparkassen Eschenbach i d Opf -alt-
75360011;88;Raiffeisenbank Weiden -alt-
75362039;88;Raiffeisenbank Floß
75363189;88;Raiffeisenbank Neustadt-Vohenstrauß -alt-
75390000;88;Volksbank Raiffeisenbank Nordoberpfalz
76000000;09;Bundesbank
76010085;24;Postbank Ndl der Deutsche Bank
76020070;99;UniCredit Bank - HypoVereinsbank
76020099;09;UniCredit Bank - HypoVereinsbank Prepaid Card
76026000;C7;norisbank
76030080;01;BNP Paribas Niederlassung Deutschland
76030600;06;Isbank Filiale Nürnberg
76030800;01;flatexDEGIRO Bank
76032000;06;TeamBank Nürnberg
76032001;06;TeamBank Nürnberg GF Austria
76035000;09;UmweltBank
76040060;09;Commerzbank CC
76040061;13;Commerzbank
76040062;09;Commerzbank CC
76040065;13;Commerzbank, Filiale Nürnberg 2
76050000;09;Bayerische Landesbank
76050101;49;Sparkasse Nürnberg
76052080;00;Sparkasse Neumarkt i d OPf-Parsberg
76060000;09;DZ BANK
76060618;88;Volksbank Raiffeisenbank -alt-
76061025;88;Raiffeisen Spar+Kreditbank Lauf a d Pegnitz -alt-
76061482;88;Raiffeisenbank im Nürnberger Land
76069369;88;Raiffeisenbank Auerbach-Freihung
76069372;88;Raiffeisenbank Bad Windsheim
76069378;88;Raiffeisenbank Bechhofen
76069404;88;Raiffeisenbank Uehlfeld-Dachsbach
76069409;88;Raiffeisenbank Dietenhofen -alt-
76069410;88;Raiffeisenbank Dietersheim und Umgebung
76069440;88;Raiffeisenbank Altdorf-Feucht -alt-
76069441;88;VR-Bank Feuchtwangen-Limes -alt-
76069448;88;Raiffeisenbank -alt-
76069449;88;Raiffeisen - meine Bank
76069462;88;Raiffeisenbank Altmühl-Jura
76069468;88;Raiffeisenbank Weißenburg-Gunzenhausen -alt-
76069486;88;Raiffeisenbank Hirschau
76069512;88;Raiffeisenbank Knoblauchsland Nürnberg-Buch -alt-
76069553;88;Raiffeisenbank Neumarkt
76069559;88;VR TeilhaberBank Metropolregion Nürnberg
76069564;88;Raiffeisenbank Oberferrieden-Burgthann
76069576;88;Raiffeisenbank Plankstetten
76069602;88;Raiffeisenbank DreiFranken
76069611;88;Raiffeisenbank Unteres Vilstal
76069635;88;Raiffeisenbank Ursensollen-Ammerthal-Hohenburg -alt-
76069663;88;Raiffeisenbank Heilsbronn-Windsbach -alt-
76069669;88;Raiffeisenbank Knoblauchsland-Bibertgrund
76070012;63;Deutsche Bank
76070024;63;Deutsche Bank
76070324;63;Postbank/DSL Ndl der Deutsche Bank
76070361;63;Postbank/DSL Ndl der Deutsche Bank
76080040;76;Commerzbank vormals Dresdner Bank
76080053;76;Commerzbank vormals Dresdner Bank Zw 53
76080055;09;Commerzbank vormals Dresdner Bank Zw 55
76080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
76080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
76089480;09;Commerzbank vormals Dresdner Bank ITGK
76089482;09;Commerzbank vormals Dresdner Bank ITGK
76090400;88;Evenord-Bank
76090500;09;Sparda-Bank Nürnberg
76090900;91;PSD Bank
76211900;88;CVW-Privatbank
76220073;99;UniCredit Bank - HypoVereinsbank
76240011;13;Commerzbank Fürth Bayern
76250000;00;Sparkasse Fürth
76251020;00;Sparkasse im Landkreis Neustadt a.d. Aisch - Bad Windsheim
76320072;99;UniCredit Bank - HypoVereinsbank
76340061;13;Commerzbank Erlangen
76350000;49;Stadt- u. Kreissparkasse Erlangen Höchstadt Herzogenaurach
76351040;00;Sparkasse Forchheim
76351560;00;Kreissparkasse Höchstadt
76360033;88;VR-Bank Erlangen-Höchstadt-Herzogenaurach -alt-
76391000;88;VR Bank Bamberg-Forchheim Volks- Raiffeisenbank
76420080;99;UniCredit Bank - HypoVereinsbank
76450000;A5;Sparkasse Mittelfranken-Süd
76460015;88;Raiffeisenbank Roth-Schwabach -alt-
76461485;88;Raiffeisenbank am Rothsee -alt-
76520071;99;UniCredit Bank - HypoVereinsbank
76550000;00;Sparkasse Ansbach
76551020;00;Kreis- und Stadtsparkasse Dinkelsbühl -alt-
76551540;00;Vereinigte Sparkassen Gunzenhausen -alt-
76551860;00;Stadt- und Kreissparkasse Rothenburg -alt-
76560060;88;VR-Bank Mittelfranken Mitte
76591000;88;VR Bank im südlichen Franken
77020070;99;UniCredit Bank - HypoVereinsbank
77040080;13;Commerzbank Bamberg
77050000;00;Sparkasse Bamberg
77060100;88;VR Bank Bamberg Raiffeisen-Volksbank -alt-
77061004;88;Raiffeisenbank Obermain Nord -alt-
77061425;88;Raiffeisen-Volksbank -alt-
77062014;88;Raiffeisenbank Burgebrach-Stegaurach
77062139;88;Volksbank Raiffeisenbank Obermain
77069044;88;Raiffeisenbank Küps-Mitwitz-Stockheim
77069051;88;Raiffeisenbank -alt-
77069052;88;Raiffeisenbank Heroldsbach -alt-
77069091;88;Raiffeisenbank Ebrachgrund -alt-
77069461;88;Vereinigte Raiffeisenbanken -alt-
77069739;88;Raiffeisenbank Thurnauer Land -alt-
77069764;88;Raiffeisenbank Oberpfalz NordWest
77069782;88;Raiffeisenbank am Kulm
77069836;88;Raiffeisenbank Berg-Bad Steben -alt-
77069868;88;Raiffeisenbank Oberland
77069870;88;Raiffeisenbank Hochfranken West
77069906;88;Raiffeisenbank Wüstenselbitz
77069908;88;Raiffeisenbank Sparneck-Stammbach-Zell -alt-
77091800;88;VR-Bank Lichtenfels-Ebern
77120073;99;UniCredit Bank - HypoVereinsbank
77140061;13;Commerzbank
77150000;00;Sparkasse Kulmbach-Kronach
77190000;88;VR Bank Oberfranken Mitte
77320072;99;UniCredit Bank - HypoVereinsbank
77322200;00;FNZ Bank
77340076;13;Commerzbank
77350110;00;Sparkasse Bayreuth
77363749;88;Raiffeisenbank -alt-
77365792;88;Raiffeisenbank Fränkische Schweiz
78020070;99;UniCredit Bank - HypoVereinsbank
78040081;13;Commerzbank Hof Saale
78050000;00;Sparkasse Hochfranken
78055050;00;Sparkasse Hochfranken -alt-
78060896;88;VR Bank Bayreuth-Hof
78140000;13;Commerzbank
78160069;88;VR-Bank Fichtelgebirge-Frankenwald
78161575;88;Raiffeisenbank im Stiftland -alt-
78320076;99;UniCredit Bank - HypoVereinsbank
78340091;13;Commerzbank
78350000;00;Sparkasse Coburg-Lichtenfels
78360000;88;VR-Bank Coburg
79000000;09;Bundesbank
79020076;99;UniCredit Bank - HypoVereinsbank
79030001;09;Fürstlich Castellsche Bank Credit-Casse
79032038;00;MERKUR PRIVATBANK
79040047;13;Commerzbank Würzburg
79050000;00;Sparkasse Mainfranken Würzburg
79063060;88;Raiffeisenbank Estenfeld-Bergtheim -alt-
79063122;88;Raiffeisenbank Höchberg
79065028;88;VR-Bank Bad Kissingen
79069001;88;Raiffeisenbank Mainschleife - Steigerwald
79069010;88;VR-Bank Schweinfurt -alt-
79069031;88;Raiffeisenbank Bütthard-Gaukönigshofen
79069150;88;Raiffeisenbank Main-Spessart
79069165;88;VR-Bank Main-Rhön
79069181;88;Raiffeisenbank -alt-
79069188;88;Raiffeisenbank im Grabfeld
79069213;88;Raiffeisenbank
79070016;63;Deutsche Bank
79070024;63;Deutsche Bank
79080052;76;Commerzbank vormals Dresdner Bank
79080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
79090000;88;Volksbank Raiffeisenbank Würzburg
79161058;88;Raiffeisenbank Fränkisches Weinland -alt-
79161499;88;Raiffeisenbank Kitzinger Land -alt-
79190000;88;VR Bank Kitzingen
79320075;99;UniCredit Bank - HypoVereinsbank
79330111;09;Bankhaus Max Flessa
79340054;13;Commerzbank Schweinfurt
79350000;00;Städtische Sparkasse Schweinfurt -alt-
79350101;00;Sparkasse Schweinfurt-Haßberge
79351010;00;Sparkasse Bad Kissingen
79351730;00;Sparkasse Ostunterfranken -alt-
79353090;00;Sparkasse Bad Neustadt a d Saale
79362081;88;VR-MainBank
79363016;88;Volksbank Raiffeisenbank Rhön-Grabfeld -alt-
79363151;88;Raiffeisen-Volksbank Haßberge -alt-
79364069;88;Raiffeisenbank Frankenwinheim und Umgebung -alt-
79380051;76;Commerzbank vormals Dresdner Bank
79520070;99;UniCredit Bank - HypoVereinsbank
79540049;13;Commerzbank
79550000;00;Sparkasse Aschaffenburg Miltenberg
79561348;88;Raiffeisenbank Bachgau -alt-
79562514;88;Raiffeisen-Volksbank Aschaffenburg -alt-
79565568;88;Raiffeisenbank Waldaschaff-Heigenbrücken -alt-
79567531;88;VR-Bank -alt-
79568518;88;Raiffeisenbank Haibach-Obernau
79570024;63;Deutsche Bank
79570051;63;Deutsche Bank
79570324;63;Postbank/DSL Ndl der Deutsche Bank
79570364;63;Postbank/DSL Ndl der Deutsche Bank
79580099;76;Commerzbank vormals Dresdner Bank
79589402;09;Commerzbank vormals Dresdner Bank ITGK
79590000;88;Volksbank Aschaffenburg -alt-
79650000;00;Sparkasse Miltenberg-Obernburg -alt-
79665540;88;Raiffeisenbank Elsavatal
79666548;88;Raiffeisenbank Großostheim-Obernburg -alt-
79668509;88;Raiffeisenbank Eichenbühl und Umgebung
79690000;88;Raiffeisen-Volksbank Miltenberg -alt-
80020086;99;UniCredit Bank - HypoVereinsbank
80020087;99;UniCredit Bank - HypoVereinsbank
80040000;13;Commerzbank
80050500;20;Kreissparkasse Merseburg-Querfurt -alt-
80053000;20;Sparkasse Burgenlandkreis
80053572;C0;Stadtsparkasse Dessau
80053622;C0;Kreissparkasse Köthen -alt-
80053722;C0;Kreissparkasse Anhalt-Bitterfeld
80053762;B6;Saalesparkasse
80054000;20;Kreissparkasse Weißenfels -alt-
80055008;20;Sparkasse Mansfeld-Südharz
80055500;20;Salzlandsparkasse
80062608;32;Volksbank Elsterland -alt-
80063508;28;Harzer Volksbank
80063558;32;Volksbank
80063598;32;Volksbank Wittenberg
80063628;32;Volksbank
80063648;28;Volks- und Raiffeisenbank Saale-Unstrut
80063678;32;VR-Bank Zeitz -alt-
80063718;32;Volks- und Raiffeisenbank Eisleben -alt-
80080000;76;Commerzbank vormals Dresdner Bank
80093574;32;Volksbank Dessau-Anhalt
80093784;32;Volksbank Halle, Saale
80550101;20;Sparkasse Wittenberg
80550200;20;Kreissparkasse Anhalt-Zerbst -alt-
81000000;09;Bundesbank
81010400;27;Investitionsbank Sachsen-Anhalt
81020500;09;SozialBank
81040000;13;Commerzbank
81050555;20;Kreissparkasse Stendal
81052000;20;Harzsparkasse
81053272;C0;Sparkasse MagdeBurg
81054000;20;Sparkasse Jerichower Land -alt-
81055000;20;Kreissparkasse Börde
81055555;20;Sparkasse Altmark West
81063028;32;Raiffeisenbank Kalbe-Bismark
81063238;32;Volksbank Jerichower Land
81068106;09;Bank für Kirche und Diakonie - KD-Bank Gf Sonder-BLZ
81069052;32;Volksbank Börde-Bernburg
81070000;63;Deutsche Bank
81070024;63;Deutsche Bank
81080000;76;Commerzbank vormals Dresdner Bank
81093034;32;Volksbank
81093054;32;Volksbank Stendal
81093274;32;Volksbank Magdeburg
82000000;09;Bundesbank
82020086;99;UniCredit Bank - HypoVereinsbank
82020087;99;UniCredit Bank - HypoVereinsbank
82020088;99;UniCredit Bank - HypoVereinsbank
82040000;13;Commerzbank
82040085;13;Commerzbank, Gf Web-K
82050000;00;Landesbank Hessen-Thür Girozentrale Erfurt
82051000;20;Sparkasse Mittelthüringen
82052020;20;Kreissparkasse Gotha
82054052;C0;Kreissparkasse Nordhausen
82055000;20;Kyffhäusersparkasse
82056060;20;Sparkasse Unstrut-Hainich
82057070;20;Kreissparkasse Eichsfeld
82060197;06;Pax-Bank
82064038;32;VR Bank in Thüringen
82064088;32;VR Bank Ihre Heimatbank
82064168;32;Raiffeisenbank Gotha -alt-
82064188;32;VR Bank Weimar
82064228;32;Erfurter Bank -alt-
82070000;63;Deutsche Bank
82070024;63;Deutsche Bank
82070324;63;Postbank/DSL Ndl der Deutsche Bank
82070366;63;Postbank/DSL Ndl der Deutsche Bank
82080000;76;Commerzbank vormals Dresdner Bank
82094004;06;Volksbank Heiligenstadt -alt-
82094054;32;Nordthüringer Volksbank -alt-
83020086;99;UniCredit Bank - HypoVereinsbank
83020087;99;UniCredit Bank - HypoVereinsbank
83020088;99;UniCredit Bank - HypoVereinsbank
83040000;13;Commerzbank
83050000;20;Sparkasse Gera-Greiz
83050200;20;Sparkasse Altenburger Land
83050303;20;Kreissparkasse Saalfeld-Rudolstadt
83050505;20;Kreissparkasse Saale-Orla
83053030;20;Sparkasse Jena-Saale-Holzland
83064488;32;Raiffeisen-Volksbank Hermsdorfer Kreuz
83065408;32;VR-Bank Altenburger Land / Deutsche Skatbank
83080000;76;Commerzbank vormals Dresdner Bank
83094444;32;Raiffeisen-Volksbank Saale-Orla -alt-
83094454;06;Volksbank Gera-Jena-Rudolstadt
83094494;32;Volksbank Eisenberg
83094495;32;EthikBank, Zndl der Volksbank Eisenberg
84020087;99;UniCredit Bank - HypoVereinsbank
84040000;13;Commerzbank
84050000;20;Rhön-Rennsteig-Sparkasse
84051010;20;Sparkasse Arnstadt-Ilmenau
84054040;20;Kreissparkasse Hildburghausen
84054722;20;Sparkasse Sonneberg
84055050;20;Wartburg-Sparkasse
84064798;88;Genobank Rhön-Grabfeld
84069065;32;Raiffeisenbank Schleusingen -alt-
84080000;76;Commerzbank vormals Dresdner Bank
84094754;32;VR-Bank in Nordhessen Westthüringen
84094755;32;VR-Bank Bad Salzungen Schmalkalden GAA
84094814;32;Volksbank Thüringen Mitte
85010500;09;Sächsische Aufbaubank -Förderbank-
85020086;99;UniCredit Bank - HypoVereinsbank
85020500;09;SozialBank
85040000;13;Commerzbank
85040060;09;Commerzbank CC
85040061;09;Commerzbank CC
85050100;20;Sparkasse Oberlausitz-Niederschlesien
85050300;20;Ostsächsische Sparkasse Dresden
85055000;20;Sparkasse Meißen
85060000;32;Volksbank Pirna
85065028;32;Raiffeisenbank Neustadt, Sachs -alt-
85080000;76;Commerzbank vormals Dresdner Bank
85080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
85080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
85080200;76;Commerzbank vormals Dresdner Bank
85089270;09;Commerzbank vormals Dresdner Bank ITGK
85090000;06;Volksbank Dresden-Bautzen
85094984;06;Volksbank Riesa
85095004;06;Volksbank Raiffeisenbank Meißen Großenhain
85550000;20;Kreissparkasse Bautzen
85590000;06;Volksbank Bautzen -alt-
85590100;06;Volksbank Löbau-Zittau
85591000;06;Volksbank Raiffeisenbank Niederschlesien
86000000;09;Bundesbank
86010090;24;Postbank Ndl der Deutsche Bank
86010424;09;Aareal Bank ehem. Filiale Leipzig
86020086;99;UniCredit Bank - HypoVereinsbank
86020500;09;SozialBank
86021000;09;aifinyo payments
86033300;09;Openbank Deutschland
86040000;13;Commerzbank
86040060;09;Commerzbank CC
86040061;09;Commerzbank CC
86050000;09;ZV Landesbank Baden-Württemberg
86050200;20;Sparkasse Muldental
86050600;20;Kreissparkasse Torgau-Oschatz -alt-
86055002;20;Sparkasse Delitzsch-Eilenburg -alt-
86055462;C0;Kreissparkasse Döbeln
86055592;D0;Stadt- und Kreissparkasse Leipzig
86065448;32;VR Bank Leipziger Land
86065468;06;VR-Bank Mittelsachsen
86065483;06;Raiffeisenbank Grimma
86069070;06;Raiffeisenbank -alt-
86070000;63;Deutsche Bank
86070024;63;Deutsche Bank
86070407;63;Postbank/DSL Ndl der Deutsche Bank
86070424;63;Postbank/DSL Ndl der Deutsche Bank
86080000;76;Commerzbank vormals Dresdner Bank
86080055;76;Commerzbank vormals Dresdner Bank Zw 55
86080057;76;Commerzbank vormals Dresdner Bank Gf ZW 57
86080085;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 1
86080086;09;Commerzbank vormals Dresdner Bank, PCC DCC-ITGK 2
86089280;09;Commerzbank vormals Dresdner Bank ITGK
86095484;06;Volks- und Raiffeisenbank Muldental
86095554;06;Volksbank Delitzsch -alt-
86095604;06;Leipziger Volksbank
87000000;09;Bundesbank
87020086;99;UniCredit Bank - HypoVereinsbank
87020087;99;UniCredit Bank - HypoVereinsbank
87020088;99;UniCredit Bank - HypoVereinsbank
87040000;13;Commerzbank
87050000;20;Sparkasse Chemnitz
87051000;20;Sparkasse Mittelsachsen -alt-
87052000;20;Sparkasse Mittelsachsen
87054000;20;Erzgebirgssparkasse
87055000;20;Sparkasse Zwickau
87058000;20;Sparkasse Vogtland
87069075;06;Volksbank Mittleres Erzgebirge
87069077;06;Vereinigte Raiffeisenbank Burgstädt -alt-
87070000;63;Deutsche Bank
87070024;63;Deutsche Bank
87070406;63;Postbank/DSL Ndl der Deutsche Bank
87070424;63;Postbank/DSL Ndl der Deutsche Bank
87080000;76;Commerzbank vormals Dresdner Bank
87095824;06;Volksbank Vogtland-Saale-Orla
87095899;09;Volksbank Vogtland GAA
87095934;06;Volksbank Zwickau
87095974;06;Volksbank-Raiffeisenbank Glauchau
87096124;06;Volksbank Mittweida
87096214;06;Volksbank Chemnitz
`.trim().split(/\r?\n/) };
if (typeof module !== "undefined") module.exports = bankliste;

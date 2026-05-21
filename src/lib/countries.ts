export interface CountryData {
  [countryName: string]: {
    channels: string[];
    website?: string;
    youtubeChannels?: { [channelName: string]: string }; // Map channel name to YouTube Channel ID
  };
}

export const COUNTRIES: CountryData = {
  "Global": {
    channels: ["Reuters", "Associated Press", "BBC World News", "CNN International", "Al Jazeera English", "DW News", "France 24"],
    website: "https://www.reuters.com",
    youtubeChannels: { 
      "BBC World News": "UC16niRr50-MSBwiO3YDb3RA",
      "CNN International": "UCupvZG-5ko_eiXAupbDfxWw",
      "Al Jazeera English": "UCNye-wNBqNL5ZzHSJj3l8Bg",
      "DW News": "UCknLrEdhRCp1aegoMqRaCZg",
      "France 24": "UCR0fZh5SBxxMNYdg0VzRFkg"
    }
  },
  "Afghanistan": {
    channels: ["TOLOnews", "TOLO TV", "RTA Afghanistan"],
    website: "https://tolonews.com",
    youtubeChannels: { 
      "TOLOnews": "@TOLONews", 
      "TOLO TV": "@TOLOTV", 
      "RTA Afghanistan": "@RTA_Afghanistan" 
    }
  },
  "Albania": {
    channels: ["Top Channel", "Klan", "Vizion Plus", "A2CNN", "News 24", "Euronews Albania", "ABC News", "Ora News", "RTSH"],
    website: "https://top-channel.tv",
    youtubeChannels: {
      "Top Channel": "@TopChannelAlbania",
      "Klan": "@tvklan",
      "Vizion Plus": "@VizionPlusTV",
      "A2CNN": "@A2CNN",
      "News 24": "@News24Albania",
      "Euronews Albania": "@euronewsalbania",
      "ABC News": "@abcnewsalbania",
      "Ora News": "@oranews",
      "RTSH": "@RTSHqiptar"
    }
  },
  "Algeria": {
    channels: ["ENTV", "Ennahar TV", "Echourouk TV", "El Bilad TV"],
    website: "https://www.entv.dz",
    youtubeChannels: {
      "ENTV": "@ENTVALgerie",
      "Ennahar TV": "@ennahartv",
      "Echourouk TV": "@echourouktv",
      "El Bilad TV": "@elbiladtv"
    }
  },
  "Andorra": {
    channels: ["TVA"],
    website: "https://www.rtva.ad",
    youtubeChannels: { "TVA": "@rtvandorra" }
  },
  "Angola": {
    channels: ["TPA", "TPA Notícias", "TV Zimbo"],
    website: "https://www.tpa.ao",
    youtubeChannels: {
      "TPA": "@TPAOnline",
      "TPA Notícias": "@TPANoticias",
      "TV Zimbo": "@TVZimbo"
    }
  },
  "Antigua and Barbuda": {
    channels: ["ABS Television"],
    website: "https://abstvradio.com",
    youtubeChannels: { "ABS Television": "@abstelevision" }
  },
  "Argentina": {
    channels: ["TN", "A24", "C5N", "Crónica TV", "Canal 26", "Telefe Noticias", "El Trece", "La Nación+", "TV Pública"],
    website: "https://tn.com.ar",
    youtubeChannels: {
      "TN": "@todonoticias",
      "A24": "@A24com",
      "C5N": "@C5N",
      "Crónica TV": "@CronicaTV",
      "Canal 26": "@Canal26",
      "Telefe Noticias": "@telefenoticias",
      "El Trece": "@eltrece",
      "La Nación+": "@lanacion",
      "TV Pública": "@TVPublicaArgentina"
    }
  },
  "Armenia": {
    channels: ["Armenia 1", "ArmNews TV", "Shant TV", "Kentron TV"],
    website: "https://www.1lurer.am/en",
    youtubeChannels: {
      "Armenia 1": "@armenialtv",
      "ArmNews TV": "@ArmNewsTV",
      "Shant TV": "@ShantTV",
      "Kentron TV": "@KentronTV"
    }
  },
  "Australia": {
    channels: ["ABC News", "Sky News Australia", "SBS World News", "Nine News", "7 News", "10 News First"],
    website: "https://www.abc.net.au/news",
    youtubeChannels: {
      "ABC News": "@ABCNewsIn-depth",
      "Sky News Australia": "@SkyNewsAustralia",
      "SBS World News": "@SBSNews",
      "Nine News": "@9NewsAustralia",
      "7 News": "@7NEWSAustralia",
      "10 News First": "@10NewsFirst"
    }
  },
  "Austria": {
    channels: ["ORF", "Puls 24", "OE24"],
    website: "https://orf.at",
    youtubeChannels: {
      "ORF": "@ORF",
      "Puls 24": "@PULS24",
      "OE24": "@oe24TV"
    }
  },
  "Azerbaijan": {
    channels: ["AzTV", "iTV", "ANS TV"],
    website: "https://aztv.az",
    youtubeChannels: {
      "AzTV": "@AzTVOfficial",
      "iTV": "@itvazerbaijan",
      "ANS TV": "@ANSTV"
    }
  },
  "Bahamas": {
    channels: ["ZNS Bahamas"],
    website: "http://www.znsbahamas.com",
    youtubeChannels: { "ZNS Bahamas": "@ZNSBahamas" }
  },
  "Bahrain": {
    channels: ["Bahrain TV", "Al Arabiya", "Al Khaleejia"],
    website: "https://www.bna.bh",
    youtubeChannels: {
      "Bahrain TV": "@bahrainTV",
      "Al Arabiya": "@AlArabiya",
      "Al Khaleejia": "@AlKhaleejia"
    }
  },
  "Bangladesh": {
    channels: ["Somoy TV", "Bangla Vision TV", "ATN News", "Channel 24", "Independent TV", "BTV"],
    website: "https://www.somoynews.tv",
    youtubeChannels: {
      "Somoy TV": "@SomoyTV",
      "Bangla Vision TV": "@BanglaVisionTV",
      "ATN News": "@ATNNews",
      "Channel 24": "@Channel24Digital",
      "Independent TV": "@IndependentTelevision",
      "BTV": "@btvbangladesh"
    }
  },
  "Barbados": {
    channels: ["CBC Barbados"],
    website: "https://www.cbc.bb",
    youtubeChannels: { "CBC Barbados": "@CBCBarbados" }
  },
  "Belarus": {
    channels: ["Belarus ITV", "ONT BY", "CTV BY"],
    website: "https://www.tvr.by",
    youtubeChannels: {
      "Belarus ITV": "@BelarusITV",
      "ONT BY": "@ONTBY",
      "CTV BY": "@CTVBY"
    }
  },
  "Belgium": {
    channels: ["VRT NWS", "RTBF Info", "LN24", "VTM"],
    website: "https://www.rtbf.be/info",
    youtubeChannels: {
      "VRT NWS": "@VRTNNWS",
      "RTBF Info": "@RTBFinfo",
      "LN24": "@LN24",
      "VTM": "@vtm"
    }
  },
  "Belize": {
    channels: ["Channel 5 Belize", "7 News Belize"],
    website: "https://edition.channel5belize.com",
    youtubeChannels: {
      "Channel 5 Belize": "@Channel5Belize",
      "7 News Belize": "@7NewsBelize"
    }
  },
  "Benin": {
    channels: ["ORTB Benin", "Golfe TV", "LC2 Benin"],
    website: "https://www.ortb.bj",
    youtubeChannels: {
      "ORTB Benin": "@ORTBBenin",
      "Golfe TV": "@GolfeTV",
      "LC2 Benin": "@LC2Benin"
    }
  },
  "Bhutan": {
    channels: ["BBS Bhutan"],
    website: "http://www.bbs.bt",
    youtubeChannels: { "BBS Bhutan": "@bbsbhutan" }
  },
  "Bolivia": {
    channels: ["Unitel Bolivia", "ATB Bolivia", "Red Uno Bolivia", "Bolivia TV"],
    website: "https://www.unitel.bo",
    youtubeChannels: {
      "Unitel Bolivia": "@UnitelBolivia",
      "ATB Bolivia": "@ATBBolivia",
      "Red Uno Bolivia": "@RedUnoBolivia",
      "Bolivia TV": "@BoliviaTV"
    }
  },
  "Bosnia and Herzegovina": {
    channels: ["BHRT", "N1 BiH", "Hayat Media BIH", "Face TV", "FTV"],
    website: "https://bhrt.ba",
    youtubeChannels: {
      "BHRT": "@BHRT",
      "N1 BiH": "@N1BiH",
      "Hayat Media BIH": "@HayatMediaBIH",
      "Face TV": "@FaceTV",
      "FTV": "@FTV"
    }
  },
  "Botswana": {
    channels: ["Botswana TV", "eBotswana"],
    website: "https://www.dailynews.gov.bw",
    youtubeChannels: {
      "Botswana TV": "@BotswanaTV",
      "eBotswana": "@eBotswana"
    }
  },
  "Brazil": {
    channels: ["Rede Globo", "SBT Online", "Band Jornalismo", "TV Band", "Record News", "CNN Brasil"],
    website: "https://g1.globo.com",
    youtubeChannels: {
      "Rede Globo": "@RedeGlobo",
      "SBT Online": "@SBTonline",
      "Band Jornalismo": "@BandJornalismo",
      "TV Band": "@TVBand",
      "Record News": "@recordnews",
      "CNN Brasil": "@CNNBrasil"
    }
  },
  "Brunei": {
    channels: ["RTB News"],
    website: "https://www.rtb.gov.bn",
    youtubeChannels: { "RTB News": "@RTBNews" }
  },
  "Bulgaria": {
    channels: ["BNT", "bTV Novinite", "Nova BG"],
    website: "https://bnt.bg",
    youtubeChannels: {
      "BNT": "@BNT",
      "bTV Novinite": "@btvnovinite",
      "Nova BG": "@NovaBG"
    }
  },
  "Burkina Faso": {
    channels: ["RTB BF", "Canal 3 BF"],
    website: "https://rtb.bf",
    youtubeChannels: {
      "RTB BF": "@RTBBF",
      "Canal 3 BF": "@Canal3BF"
    }
  },
  "Burundi": {
    channels: ["RTN Burundi", "Tele Renaissance"],
    website: "https://rtnb.bi",
    youtubeChannels: {
      "RTN Burundi": "@RTNBurundi",
      "Tele Renaissance": "@TeleRenaissance"
    }
  },
  "Cabo Verde": {
    channels: ["RTC Cabo Verde", "TCV Cabo Verde"],
    website: "https://rtc.cv",
    youtubeChannels: {
      "RTC Cabo Verde": "@rtcCaboVerde",
      "TCV Cabo Verde": "@TCVCaboVerde"
    }
  },
  "Cambodia": {
    channels: ["TVK Cambodia", "TV3 Cambodia", "TV5 Cambodia"],
    website: "https://www.tvk.gov.kh",
    youtubeChannels: {
      "TVK Cambodia": "@TVKcambodia",
      "TV3 Cambodia": "@TV3Cambodia",
      "TV5 Cambodia": "@TV5Cambodia"
    }
  },
  "Cameroon": {
    channels: ["CRTV Web", "Canal 2 International", "STV Cameroon"],
    website: "https://www.crtv.cm",
    youtubeChannels: {
      "CRTV Web": "@CRTVweb",
      "Canal 2 International": "@Canal2International",
      "STV Cameroon": "@STVCameroon"
    }
  },
  "Canada": {
    channels: ["CBC News", "Radio-Canada Info", "CTV News", "Global News"],
    website: "https://www.cbc.ca/news",
    youtubeChannels: {
      "CBC News": "@CBCNews",
      "Radio-Canada Info": "@RadioCanadaInfo",
      "CTV News": "@CTVNews",
      "Global News": "@GlobalNews"
    }
  },
  "Chad": {
    channels: ["Tele Tchad"],
    website: "https://onama.td",
    youtubeChannels: { "Tele Tchad": "@TeleTchad" }
  },
  "Chile": {
    channels: ["Canal 13", "Chilevision", "TVN Chile"],
    website: "https://www.24horas.cl",
    youtubeChannels: {
      "Canal 13": "@canall3",
      "Chilevision": "@chilevision",
      "TVN Chile": "@TVNChile"
    }
  },
  "China": {
    channels: ["CCTV Video News Agency", "CGTN", "Hunan TV Official", "Dragon TV", "Zhejiang TV"],
    website: "https://www.cgtn.com",
    youtubeChannels: {
      "CCTV Video News Agency": "@CCTVVideoNewsAgency",
      "CGTN": "@CGTN",
      "Hunan TV Official": "@HunanTVOfficial",
      "Dragon TV": "@DragonTV",
      "Zhejiang TV": "@ZhejiangTV"
    }
  },
  "Colombia": {
    channels: ["Noticias RCN", "Señal Colombia", "Telecaribe TV", "Noticias Caracol"],
    website: "https://www.noticiasrcn.com",
    youtubeChannels: {
      "Noticias RCN": "@NoticiasRCN",
      "Señal Colombia": "@SenalColombia",
      "Telecaribe TV": "@TelecaribeTV",
      "Noticias Caracol": "@NoticiasCaracol"
    }
  },
  "Comoros": {
    channels: ["Television Nationale Comorienne (TNC)", "Mtsangani Television (MTV)"],
    website: "http://www.ortc.km"
  },
  "Congo (DRC)": {
    channels: ["RTNC", "RTGA", "Digital Congo"],
    website: "https://www.rtnc.cd"
  },
  "Congo (Republic)": {
    channels: ["Africanews", "Tele-Congo"],
    website: "https://www.africanews.com"
  },
  "Costa Rica": {
    channels: ["Teletica", "Repretel", "Canal 13"],
    website: "https://www.teletica.com"
  },
  "Côte d'Ivoire": {
    channels: ["RTI"],
    website: "https://www.rti.ci"
  },
  "Croatia": {
    channels: ["HRT", "RTL Televizija", "Nova TV", "HRT 4"],
    website: "https://vijesti.hrt.hr"
  },
  "Cuba": {
    channels: ["Cubavision", "Portal de la TV Cubana"],
    website: "http://www.tvcubana.icrt.cu"
  },
  "Cyprus": {
    channels: ["CyBC", "ANT1", "Mega TV"],
    website: "https://cybc.com.cy"
  },
  "Czech Republic": {
    channels: ["ČT24", "Czech TV", "TV Nova"],
    website: "https://ct24.ceskatelevize.cz"
  },
  "Denmark": {
    channels: ["DR Nyheder", "TV2 Danmark", "TV3 Danmark"],
    website: "https://www.dr.dk/nyheder",
    youtubeChannels: {
      "DR Nyheder": "@DRNyheder",
      "TV2 Danmark": "@tv2danmark",
      "TV3 Danmark": "@TV3Danmark"
    }
  },
  "Djibouti": {
    channels: ["RTD Djibouti"],
    website: "https://www.rtd.dj",
    youtubeChannels: { "RTD Djibouti": "@RTDDjibouti" }
  },
  "Dominica": {
    channels: ["Marpin Telecom"],
    website: "https://dominicanewsonline.com",
    youtubeChannels: { "Marpin Telecom": "@MarpinTelecom" }
  },
  "Dominican Republic": {
    channels: ["Telemicro RD", "Antena 7 RD", "Color Vision C9", "Telesistema 1 RD"],
    website: "https://noticiassin.com",
    youtubeChannels: {
      "Telemicro RD": "@TelemicroRD",
      "Antena 7 RD": "@Antena7RD",
      "Color Vision C9": "@ColorVisionC9",
      "Telesistema 1 RD": "@Telesistema1RD"
    }
  },
  "Ecuador": {
    channels: ["EcuaVisa", "TC Television", "Telesistema Ec"],
    website: "https://www.ecuavisa.com",
    youtubeChannels: {
      "EcuaVisa": "@EcuaVisa",
      "TC Television": "@TCTelevision",
      "Telesistema Ec": "@TelesistemaEc"
    }
  },
  "Egypt": {
    channels: ["Nile TV International", "Nile News", "Dream TV Egypt", "Al Mehwar TV"],
    website: "https://www.nile.eg",
    youtubeChannels: {
      "Nile TV International": "@NileTVInternational",
      "Nile News": "@NileNews",
      "Dream TV Egypt": "@DreamTVEgypt",
      "Al Mehwar TV": "@AlMehwarTV"
    }
  },
  "El Salvador": {
    channels: ["Canal 2 SV", "Canal 4 SV", "Canal 6 SV"],
    website: "https://www.tcsgo.com",
    youtubeChannels: {
      "Canal 2 SV": "@Canal2SV",
      "Canal 4 SV": "@Canal4SV",
      "Canal 6 SV": "@Canal6SV"
    }
  },
  "Equatorial Guinea": {
    channels: ["TVGE Oficial"],
    website: "https://www.rtvge.org",
    youtubeChannels: { "TVGE Oficial": "@TVGEOficial" }
  },
  "Eritrea": {
    channels: ["Eri TV"],
    website: "https://shabait.com",
    youtubeChannels: { "Eri TV": "@EriTV" }
  },
  "Estonia": {
    channels: ["ERR uudised", "TV3 Eesti", "Kanal 2 EE"],
    website: "https://news.err.ee",
    youtubeChannels: {
      "ERR uudised": "@ERRuudised",
      "TV3 Eesti": "@TV3Eesti",
      "Kanal 2 EE": "@Kanal2EE"
    }
  },
  "Eswatini": {
    channels: ["Eswatini TV"],
    website: "http://www.swazitv.co.sz",
    youtubeChannels: { "Eswatini TV": "@EswatiniTV" }
  },
  "Ethiopia": {
    channels: ["Ethiopian TV"],
    website: "https://www.ebc.et",
    youtubeChannels: { "Ethiopian TV": "@EthiopianTV" }
  },
  "Fiji": {
    channels: ["Fiji TV", "Mai TV Fiji", "Sky Fiji"],
    website: "https://fijivillage.com",
    youtubeChannels: {
      "Fiji TV": "@FijiTV",
      "Mai TV Fiji": "@MaiTVFiji",
      "Sky Fiji": "@SkyFiji"
    }
  },
  "Finland": {
    channels: ["YLE uutiset"],
    website: "https://yle.fi/news",
    youtubeChannels: { "YLE uutiset": "@yleuutiset" }
  },
  "France": {
    channels: ["France 24", "France Info", "BFM TV", "France Televisions"],
    website: "https://www.france24.com",
    youtubeChannels: {
      "France 24": "@FRANCE24",
      "France Info": "@franceinfo",
      "BFM TV": "@BFMTV",
      "France Televisions": "@FranceTelevisions"
    }
  },
  "Gabon": {
    channels: ["RT Gabon", "Tele Africa"],
    website: "https://www.rtgabonaise.ga",
    youtubeChannels: {
      "RT Gabon": "@RTGabon",
      "Tele Africa": "@TeleAfrica"
    }
  },
  "Gambia": {
    channels: ["GRTS Gambia"],
    website: "http://grts.gm",
    youtubeChannels: { "GRTS Gambia": "@GRTSGambia" }
  },
  "Georgia": {
    channels: ["1 TV Georgia", "Rustavi 2", "Imedi TV"],
    website: "https://1tv.ge",
    youtubeChannels: {
      "1 TV Georgia": "@1TVGeorgia",
      "Rustavi 2": "@Rustavi2",
      "Imedi TV": "@ImediTV"
    }
  },
  "Germany": {
    channels: ["DW News", "Tagesschau", "n-tv Nachrichten", "ARD", "ZDF"],
    website: "https://www.dw.com",
    youtubeChannels: {
      "DW News": "@DWNews",
      "Tagesschau": "@tagesschau",
      "n-tv Nachrichten": "@ntvNachrichten",
      "ARD": "@ARD",
      "ZDF": "@ZDF"
    }
  },
  "Ghana": {
    channels: ["GBC Ghana", "GBC 24", "Metro TV Ghana", "TV3 Ghana"],
    website: "https://www.gbcghanaonline.com",
    youtubeChannels: {
      "GBC Ghana": "@GBCGhana",
      "GBC 24": "@GBC24",
      "Metro TV Ghana": "@MetroTVGhana",
      "TV3 Ghana": "@TV3Ghana"
    }
  },
  "Greece": {
    channels: ["ERT news", "Mega TV Greece", "ANT1 TV"],
    website: "https://www.ertnews.gr",
    youtubeChannels: {
      "ERT news": "@ERTnews",
      "Mega TV Greece": "@MegaTVGreece",
      "ANT1 TV": "@ANT1TV"
    }
  },
  "Grenada": {
    channels: ["GBN Grenada", "MTV Grenada"],
    website: "https://www.gbn.gd",
    youtubeChannels: {
      "GBN Grenada": "@GBNGrenada",
      "MTV Grenada": "@MTVGrenada"
    }
  },
  "Guatemala": {
    channels: ["Canal 3 Guatemala", "Teleonce"],
    website: "https://www.chapintv.com",
    youtubeChannels: {
      "Canal 3 Guatemala": "@Canal3Guatemala",
      "Teleonce": "@Teleonce"
    }
  },
  "Guinea": {
    channels: ["RTG Guinee"],
    website: "https://rtgguinee.info",
    youtubeChannels: { "RTG Guinee": "@RTGGuinee" }
  },
  "Guyana": {
    channels: ["NCN Guyana"],
    website: "https://www.ncnguyana.com",
    youtubeChannels: { "NCN Guyana": "@NCNGuyana" }
  },
  "Haiti": {
    channels: ["Télé Haiti", "Canal 11", "Radio Télévision Caraïbes"],
    website: "https://rtvc.radiotelevisioncaraibes.com"
  },
  "Honduras": {
    channels: ["Canal 5", "Canal 11", "Televicentro"],
    website: "https://www.televicentro.com"
  },
  "Hungary": {
    channels: ["MTVA", "RTL Klub", "TV2", "Hír TV"],
    website: "https://hirado.hu"
  },
  "Iceland": {
    channels: ["RÚV"],
    website: "https://www.ruv.is"
  },
  "India": {
    channels: ["Aaj Tak", "NDTV", "ABP News", "India Today", "Republic World", "WION", "DD News", "Times Now", "Zee News", "CNN-News18"],
    website: "https://www.ndtv.com",
    youtubeChannels: {
      "Aaj Tak": "@AajTak",
      "NDTV": "@ndtv",
      "ABP News": "@abpnews",
      "India Today": "@IndiaToday",
      "Republic World": "@republikworld",
      "WION": "@WION",
      "DD News": "@DDNews",
      "Times Now": "@TimesNow",
      "Zee News": "@ZeeNews",
      "CNN-News18": "@CNNNews18"
    }
  },
  "Indonesia": {
    channels: ["BeritaSatu TV", "TVRI", "Metro TV", "Kompas TV", "CNN Indonesia"],
    website: "https://www.cnnindonesia.com",
    youtubeChannels: { "CNN Indonesia": "UCZ52qyD-GfRSTsNoDS9C1Aw" }
  },
  "Iran": {
    channels: ["Press TV", "IRINN", "HispanTV", "Al-Alam News Network", "Sahar TV", "IRIB"],
    website: "https://www.presstv.ir"
  },
  "Iraq": {
    channels: ["Al Iraqiya", "Rudaw", "Al Sharqiya", "Baghdad TV"],
    website: "https://www.rudaw.net/english",
    youtubeChannels: { "Rudaw": "UCZ52qyD-GfRSTsNoDS9C1Aw" }
  },
  "Ireland": {
    channels: ["RTÉ News Now", "RTÉ One", "RTÉ2", "TG4", "Virgin Media News"],
    website: "https://www.rte.ie/news"
  },
  "Israel": {
    channels: ["i24news", "Channel 12", "Channel 13", "Kan 11"],
    website: "https://www.i24news.tv",
    youtubeChannels: { "i24news": "UCU_g_g-w-h8yI-vL-jV0_v1A" }
  },
  "Italy": {
    channels: ["Rai News 24", "TG Norba 24", "Sky TG24", "Canale 5", "Rai 1", "Rai 2", "Rai 3"],
    website: "https://www.rainews.it"
  },
  "Jamaica": {
    channels: ["PBCJ"],
    website: "https://pbcjamaica.org"
  },
  "Japan": {
    channels: ["NHK World TV", "TBS News Bird", "Asahi Newstar", "TV Tokyo", "Fuji News Network (FNN)"],
    website: "https://www3.nhk.or.jp/nhkworld",
    youtubeChannels: { "NHK World TV": "UCm66rD0-vE-t05Xk6C41L8A" }
  },
  "Jordan": {
    channels: ["JRTV", "Al Arabiya Al Yawm", "Roya TV"],
    website: "https://royanews.tv"
  },
  "Kazakhstan": {
    channels: ["Khabar 24", "Kazakhstan TV", "Channel 31"],
    website: "https://24.kz"
  },
  "Kenya": {
    channels: ["Citizen TV Kenya", "KTN News", "NTV Kenya", "KBC"],
    website: "https://www.citizen.digital"
  },
  "Korea (North)": {
    channels: ["Korean Central Television (KCTV)"],
    website: "http://www.kcna.kp"
  },
  "Korea (South)": {
    channels: ["MBC News", "KBS", "YTN", "SBS", "Arirang TV"],
    website: "https://en.yna.co.kr",
    youtubeChannels: { "Arirang TV": "UCtT_vAs6N_fI0Uat18nkhFA" }
  },
  "Kosovo": {
    channels: ["RTK 3", "Klan Kosova", "RTV21"],
    website: "https://www.rtklive.com"
  },
  "Kuwait": {
    channels: ["Kuwait TV", "Al Rai TV", "Al Watan TV"],
    website: "https://www.kuna.net.kw"
  },
  "Kyrgyzstan": {
    channels: ["KTRK (Kabar)", "NTS", "ElTR"],
    website: "https://kabar.kg"
  },
  "Laos": {
    channels: ["Lao National Television (LNTV)"],
    website: "http://lntv.gov.la"
  },
  "Latvia": {
    channels: ["LTV"],
    website: "https://eng.lsm.lv"
  },
  "Lebanon": {
    channels: ["Al Jadeed TV", "LBCI", "MTV Lebanon", "OTV"],
    website: "https://www.aljadeed.tv"
  },
  "Lesotho": {
    channels: ["Lesotho National Broadcasting Service (LNBS)"],
    website: "http://www.lnbs.org.ls"
  },
  "Liberia": {
    channels: ["LBS", "Super Bongers TV", "Power TV"],
    website: "https://elbcradio.com"
  },
  "Libya": {
    channels: ["Libya TV (Al Watanya)", "Libya Al Ahrar", "Al Nabaa TV"],
    website: "https://libyaalahrar.tv"
  },
  "Lithuania": {
    channels: ["LRT"],
    website: "https://www.lrt.lt/en"
  },
  "Luxembourg": {
    channels: ["RTL", "Chamber TV"],
    website: "https://www.rtl.lu"
  },
  "Malaysia": {
    channels: ["Bernama TV", "Astro Awani", "TV3"],
    website: "https://www.bernama.com"
  },
  "Maldives": {
    channels: ["PSM", "Raajje TV", "Sun TV"],
    website: "https://psmnews.mv"
  },
  "Mali": {
    channels: ["ORTM", "Joliba TV News"],
    website: "https://www.ortm.ml"
  },
  "Malta": {
    channels: ["PBS", "One News", "NET TV"],
    website: "https://www.tvm.com.mt/mt"
  },
  "Marshall Islands": {
    channels: ["Marshall Islands Broadcasting Corporation (MIBC)"],
    website: "https://www.marshallislandsjournal.com"
  },
  "Mauritania": {
    channels: ["TVM"],
    website: "http://tvm.mr"
  },
  "Mauritius": {
    channels: ["MBC", "Radio Plus TV", "Channel 6"],
    website: "https://mbc.mbcradio.tv"
  },
  "Mexico": {
    channels: ["N+", "adn40", "Milenio Televisión", "Canal Once"],
    website: "https://www.nmas.com.mx"
  },
  "Moldova": {
    channels: ["Teleradio-Moldova", "TV8", "Publika TV"],
    website: "https://trm.md"
  },
  "Monaco": {
    channels: ["Monaco Info", "TV Monaco"],
    website: "https://www.monacoinfo.com"
  },
  "Mongolia": {
    channels: ["MNB", "TV5", "Channel 25", "Eagle News"],
    website: "http://www.mnb.mn"
  },
  "Montenegro": {
    channels: ["RTCG", "Nova M", "Vijesti TV"],
    website: "https://www.vijesti.me"
  },
  "Morocco": {
    channels: ["2M TV", "Al Aoula", "Medi1 TV", "Chada TV"],
    website: "https://www.2m.ma"
  },
  "Mozambique": {
    channels: ["TVM", "STV", "Miramar TV"],
    website: "http://www.tvm.co.mz"
  },
  "Myanmar": {
    channels: ["MRTV", "Myanmar International TV", "Myawaddy TV", "Channel 7", "Fortune TV"],
    website: "https://www.mrtv.gov.mm"
  },
  "Namibia": {
    channels: ["NBC", "One Africa TV", "tvn"],
    website: "https://www.nbc.na"
  },
  "Nauru": {
    channels: ["Nauru Television (NTV)"],
    website: "http://www.naurugov.nr"
  },
  "Nepal": {
    channels: ["Nepal TV", "Kantipur TV", "News 24", "AP1 TV", "Image News"],
    website: "https://ekantipur.com"
  },
  "Netherlands": {
    channels: ["NPO Nieuws", "RTL Nieuws", "BNNVARA", "NOS Journaal", "WNL"],
    website: "https://nos.nl"
  },
  "New Zealand": {
    channels: ["TVNZ 1", "TVNZ 2", "Newshub", "RNZ", "Whakaata Māori"],
    website: "https://www.rnz.co.nz"
  },
  "Nicaragua": {
    channels: ["Canal 2", "Canal 4", "Canal 10", "TN8"],
    website: "https://www.canal4.com.ni"
  },
  "Niger": {
    channels: ["ORTN"],
    website: "http://www.ortn.ne"
  },
  "Nigeria": {
    channels: ["Channels TV", "AIT", "Arise TV", "TVC News", "NTA"],
    website: "https://www.channelstv.com"
  },
  "Norway": {
    channels: ["NRK", "TV 2 Nyheter", "TV 2 Direkte", "TV 2 Zebra"],
    website: "https://www.nrk.no"
  },
  "Oman": {
    channels: ["Oman TV", "Al Arabiya"],
    website: "https://www.omannews.gov.om"
  },
  "Pakistan": {
    channels: ["ARY News", "Geo News", "Dawn News", "PTV News", "Samaa TV", "Express News", "24 News HD", "Apna News"],
    website: "https://www.dawn.com",
    youtubeChannels: {
      "ARY News": "@ARYNEWSOFFICIAL",
      "Geo News": "@geonews",
      "Dawn News": "@DawnNewsTV",
      "PTV News": "@PTVNewsOfficial",
      "Samaa TV": "@SamaaTV",
      "Express News": "@ExpressNewsPK",
      "24 News HD": "@24NewsHD",
      "Apna News": "@ApnaNewsTV"
    }
  },
  "Palestine": {
    channels: ["Palestine TV", "Shehab News Agency", "Al Quds TV"],
    website: "https://www.wafa.ps"
  },
  "Panama": {
    channels: ["TVN", "Telemetro", "RPC TV", "SERTV"],
    website: "https://www.tvn-2.com"
  },
  "Papua New Guinea": {
    channels: ["EMTV", "Kundu 2", "TV WanTok"],
    website: "https://emtv.com.pg"
  },
  "Paraguay": {
    channels: ["Telefuturo", "SNT", "Paraguay TV", "Canal 13", "Unicanal"],
    website: "https://www.abc.com.py"
  },
  "Peru": {
    channels: ["América Televisión", "Panamericana Televisión", "Latina Televisión", "TV Perú", "Canal N"],
    website: "https://elcomercio.pe"
  },
  "Philippines": {
    channels: ["ANC", "One News", "PTV", "GMA News TV", "Brigada News TV"],
    website: "https://news.abs-cbn.com"
  },
  "Poland": {
    channels: ["TVP Info", "Telewizja Republika", "TVN24", "Polsat News"],
    website: "https://tvn24.pl"
  },
  "Portugal": {
    channels: ["RTP3", "RTP1", "RTP2", "RTP Memória", "SIC Notícias", "TVI24"],
    website: "https://www.rtp.pt/noticias"
  },
  "Qatar": {
    channels: ["Al Jazeera (Arabic)", "Al Jazeera English", "Al Jazeera Balkans", "Al Jazeera Mubasher"],
    website: "https://www.aljazeera.com",
    youtubeChannels: { "Al Jazeera English": "UCNye-wNBqNL5ZzHSJj3l8Bg" }
  },
  "Romania": {
    channels: ["TVR Info", "Antena 3 CNN", "Digi24", "Realitatea TV", "B1 TV", "România TV"],
    website: "https://www.digi24.ro"
  },
  "Russia": {
    channels: ["Russia 24", "RT", "Channel One Russia", "NTV", "REN TV"],
    website: "https://www.rt.com"
  },
  "Rwanda": {
    channels: ["RBA", "RTV", "TV1", "KT"],
    website: "https://www.rba.co.rw"
  },
  "Saudi Arabia": {
    channels: ["Al Arabiya", "Al Ekhbariya", "Saudi TV", "Rotana Khaleejiyat"],
    website: "https://www.alarabiya.net"
  },
  "Singapore": {
    channels: ["CNA", "Mediacorp Channel 5", "Mediacorp Channel 8"],
    website: "https://www.channelnewsasia.com",
    youtubeChannels: { "CNA": "UC83W62qvBMhPz7831_zIZz" }
  },
  "South Africa": {
    channels: ["SABC News", "eNCA", "Newzroom Afrika", "SABC 1", "SABC 2", "SABC 3"],
    website: "https://www.sabcnews.com"
  },
  "Spain": {
    channels: ["24 Horas", "La 1", "La 2", "Antena 3 Noticias", "Telecinco", "laSexta Noticias", "Cuatro"],
    website: "https://www.rtve.es/noticias"
  },
  "Sri Lanka": {
    channels: ["Ada Derana 24/7", "ITN", "Sirasa TV", "News First"],
    website: "http://www.adaderana.lk"
  },
  "Sweden": {
    channels: ["SVT"],
    website: "https://www.svt.se"
  },
  "Switzerland": {
    channels: ["SRF info", "RTS Info", "RSI Info"],
    website: "https://www.swissinfo.ch"
  },
  "Taiwan": {
    channels: ["Taiwan Broadcasting System (TBS)", "CTV", "FTV", "TTV", "PTS", "SET News", "TVBS News", "EBC News", "UDN TV", "Sanlih (SET)", "Formosa News"],
    website: "https://focustaiwan.tw"
  },
  "Tanzania": {
    channels: ["TBC", "Azam TV", "Channel Ten", "ITV"],
    website: "https://www.tbc.go.tz"
  },
  "Thailand": {
    channels: ["NBT", "Thai PBS", "Channel 3", "Channel 7", "Channel 8", "MCOT HD", "PPTV HD"],
    website: "https://www.bangkokpost.com"
  },
  "Turkey": {
    channels: ["TRT Haber", "TRT World", "CNN Türk", "NTV", "Habertürk TV", "A Haber", "Kanal D", "ATV", "Show TV", "Star TV"],
    website: "https://www.trtworld.com",
    youtubeChannels: { "TRT World": "UC7fWeaHhqgM4Ry-RMpM2_5Q" }
  },
  "Uganda": {
    channels: ["UBC", "NTV Uganda", "NBS Television", "Urban TV", "Sanyuka TV", "Bukedde TV", "BBS TV"],
    website: "https://www.monitor.co.ug"
  },
  "Ukraine": {
    channels: ["Suspilne", "24 Kanal", "ICTV", "Ukraina 24", "Channel 5", "Priamyi (Direct) Channel"],
    website: "https://www.ukrinform.net"
  },
  "United Arab Emirates (UAE)": {
    channels: ["Sky News Arabia", "Al Arabiya", "Dubai TV", "Abu Dhabi TV", "Sharjah TV"],
    website: "https://www.thenationalnews.com"
  },
  "United Kingdom (UK)": {
    channels: ["BBC News", "Sky News", "GB News", "TalkTV"],
    website: "https://www.bbc.com/news",
    youtubeChannels: {
      "BBC News": "@BBCNews",
      "Sky News": "@SkyNews",
      "GB News": "@GBNewsOnline",
      "TalkTV": "@TalkTV"
    }
  },
  "United States (US)": {
    channels: ["CNN", "Fox News", "MSNBC", "ABC News", "CBS News", "NBC News", "Newsmax TV", "NewsNation", "Scripps News", "PBS NewsHour"],
    website: "https://www.cnn.com",
    youtubeChannels: {
      "CNN": "@CNN",
      "Fox News": "@FoxNews",
      "MSNBC": "@MSNBC",
      "ABC News": "@ABCNews",
      "CBS News": "@CBSNews",
      "NBC News": "@NBCNews",
      "Newsmax TV": "@NewsmaxTV",
      "NewsNation": "@NewsNation",
      "Scripps News": "@ScrippsNews",
      "PBS NewsHour": "@PBSNewsHour"
    }
  },
  "Venezuela": {
    channels: ["Telesur", "VTV", "Globovisión", "Televen", "Venevisión"],
    website: "https://www.telesurenglish.net"
  },
  "Vietnam": {
    channels: ["VTV"],
    website: "https://vtv.vn"
  },
  "Zambia": {
    channels: ["ZNBC", "Muvi TV", "Prime TV", "Diamond TV"],
    website: "https://www.znbc.co.zm"
  },
  "Zimbabwe": {
    channels: ["ZBC", "ZTN", "3K TV", "Channel 27"],
    website: "https://www.zbc.co.zw"
  }
};



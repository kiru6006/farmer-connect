export interface GeoDistrict {
  id: string;
  lgdCode: string;
  nameEn: string;
  nameTa: string;
  approxLat: number;
  approxLng: number;
  aliases: string[];
}

export interface GeoTaluk {
  id: string;
  districtId: string;
  officialCode: string;
  nameEn: string;
  nameTa: string;
  approxLat?: number;
  approxLng?: number;
}

export interface GeoDevelopmentBlock {
  id: string;
  districtId: string;
  lgdCode: string;
  nameEn: string;
  nameTa: string;
}

export interface GeoVillagePanchayat {
  id: string;
  districtId: string;
  blockId: string;
  lgdCode: string;
  nameEn: string;
  nameTa: string;
}

export interface GeoHabitation {
  id: string;
  districtId: string;
  blockId: string;
  panchayatId: string;
  nameEn: string;
  nameTa: string;
}

export interface GeoUrbanLocalBody {
  id: string;
  districtId: string;
  ulbType: 'MUNICIPAL_CORPORATION' | 'MUNICIPALITY' | 'TOWN_PANCHAYAT';
  lgdCode: string;
  nameEn: string;
  nameTa: string;
}

export interface GeoSelectionValue {
  areaType: 'RURAL' | 'URBAN' | 'REVENUE';
  districtId: string;
  districtNameEn: string;
  districtNameTa: string;
  talukId?: string;
  talukNameEn?: string;
  blockId?: string;
  blockNameEn?: string;
  panchayatId?: string;
  panchayatNameEn?: string;
  habitationId?: string;
  habitationNameEn?: string;
  ulbId?: string;
  ulbNameEn?: string;
  wardOrLocality?: string;
  approxLat: number;
  approxLng: number;
  gpsDetected?: boolean;
  gpsMismatchWarning?: string;
}

export interface GeoSearchHit {
  entityType: 'district' | 'taluk' | 'development_block' | 'village_panchayat' | 'habitation' | 'urban_local_body';
  id: string;
  nameEn: string;
  nameTa: string;
  districtId: string;
  districtNameEn: string;
  districtNameTa: string;
  blockId?: string;
  panchayatId?: string;
  areaClass: 'RURAL' | 'URBAN' | 'REVENUE';
  officialCode?: string;
}

export const TN_38_DISTRICTS: GeoDistrict[] = [
  { id: 'TN-D-ARIYALUR', lgdCode: '610', nameEn: 'Ariyalur', nameTa: 'அரியலூர்', approxLat: 11.1401, approxLng: 79.0786, aliases: ['Ariyalur District'] },
  { id: 'TN-D-CHENGALPATTU', lgdCode: '730', nameEn: 'Chengalpattu', nameTa: 'செங்கல்பட்டு', approxLat: 12.6921, approxLng: 79.9756, aliases: ['Chengalpet', 'Chingleput'] },
  { id: 'TN-D-CHENNAI', lgdCode: '568', nameEn: 'Chennai', nameTa: 'சென்னை', approxLat: 13.0827, approxLng: 80.2707, aliases: ['Madras'] },
  { id: 'TN-D-COIMBATORE', lgdCode: '569', nameEn: 'Coimbatore', nameTa: 'கோயம்புத்தூர்', approxLat: 11.0168, approxLng: 76.9558, aliases: ['Kovai', 'CBE', 'கோவை'] },
  { id: 'TN-D-CUDDALORE', lgdCode: '570', nameEn: 'Cuddalore', nameTa: 'கடலூர்', approxLat: 11.748, approxLng: 79.7714, aliases: ['Cuddalore District'] },
  { id: 'TN-D-DHARMAPURI', lgdCode: '571', nameEn: 'Dharmapuri', nameTa: 'தருமபுரி', approxLat: 12.1211, approxLng: 78.1582, aliases: ['Dharmapuri District', 'தர்மபுரி'] },
  { id: 'TN-D-DINDIGUL', lgdCode: '572', nameEn: 'Dindigul', nameTa: 'திண்டுக்கல்', approxLat: 10.3624, approxLng: 77.9695, aliases: ['Dindugal'] },
  { id: 'TN-D-ERODE', lgdCode: '573', nameEn: 'Erode', nameTa: 'ஈரோடு', approxLat: 11.341, approxLng: 77.7172, aliases: ['Erode District'] },
  { id: 'TN-D-KALLAKURICHI', lgdCode: '729', nameEn: 'Kallakurichi', nameTa: 'கள்ளக்குறிச்சி', approxLat: 11.7383, approxLng: 78.9571, aliases: ['Kallakkurichi'] },
  { id: 'TN-D-KANCHEEPURAM', lgdCode: '574', nameEn: 'Kancheepuram', nameTa: 'காஞ்சிபுரம்', approxLat: 12.8342, approxLng: 79.7036, aliases: ['Kanchipuram', 'Kanchi'] },
  { id: 'TN-D-KANNIYAKUMARI', lgdCode: '575', nameEn: 'Kanniyakumari', nameTa: 'கன்னியாகுமரி', approxLat: 8.0883, approxLng: 77.5385, aliases: ['Kanyakumari', 'Nagercoil'] },
  { id: 'TN-D-KARUR', lgdCode: '576', nameEn: 'Karur', nameTa: 'கரூர்', approxLat: 10.9601, approxLng: 78.0766, aliases: ['Karur District'] },
  { id: 'TN-D-KRISHNAGIRI', lgdCode: '577', nameEn: 'Krishnagiri', nameTa: 'கிருஷ்ணகிரி', approxLat: 12.5186, approxLng: 78.2137, aliases: ['Krishnagiri District'] },
  { id: 'TN-D-MADURAI', lgdCode: '578', nameEn: 'Madurai', nameTa: 'மதுரை', approxLat: 9.9252, approxLng: 78.1198, aliases: ['Madurai District'] },
  { id: 'TN-D-MAYILADUTHURAI', lgdCode: '737', nameEn: 'Mayiladuthurai', nameTa: 'மயிலாடுதுறை', approxLat: 11.1018, approxLng: 79.652, aliases: ['Mayavaram'] },
  { id: 'TN-D-NAGAPATTINAM', lgdCode: '579', nameEn: 'Nagapattinam', nameTa: 'நாகப்பட்டினம்', approxLat: 10.7672, approxLng: 79.8449, aliases: ['Nagai', 'நாகை'] },
  { id: 'TN-D-NAMAKKAL', lgdCode: '580', nameEn: 'Namakkal', nameTa: 'நாமக்கல்', approxLat: 11.2189, approxLng: 78.1674, aliases: ['Namakkal District'] },
  { id: 'TN-D-NILGIRIS', lgdCode: '581', nameEn: 'Nilgiris', nameTa: 'நீலகிரி', approxLat: 11.4916, approxLng: 76.7337, aliases: ['The Nilgiris', 'Ooty', 'Udhagamandalam'] },
  { id: 'TN-D-PERAMBALUR', lgdCode: '582', nameEn: 'Perambalur', nameTa: 'பெரம்பலூர்', approxLat: 11.2342, approxLng: 78.8807, aliases: ['Perambalur District'] },
  { id: 'TN-D-PUDUKKOTTAI', lgdCode: '583', nameEn: 'Pudukkottai', nameTa: 'புதுக்கோட்டை', approxLat: 10.3833, approxLng: 78.8001, aliases: ['Pudukottai'] },
  { id: 'TN-D-RAMANATHAPURAM', lgdCode: '584', nameEn: 'Ramanathapuram', nameTa: 'ராமநாதபுரம்', approxLat: 9.3639, approxLng: 78.8395, aliases: ['Ramnad', 'இராமநாதபுரம்'] },
  { id: 'TN-D-RANIPET', lgdCode: '731', nameEn: 'Ranipet', nameTa: 'ராணிப்பேட்டை', approxLat: 12.9222, approxLng: 79.3333, aliases: ['Ranipettai', 'இராணிப்பேட்டை'] },
  { id: 'TN-D-SALEM', lgdCode: '585', nameEn: 'Salem', nameTa: 'சேலம்', approxLat: 11.6643, approxLng: 78.146, aliases: ['Salem District'] },
  { id: 'TN-D-SIVAGANGA', lgdCode: '586', nameEn: 'Sivaganga', nameTa: 'சிவகங்கை', approxLat: 9.8433, approxLng: 78.4809, aliases: ['Sivagangai'] },
  { id: 'TN-D-TENKASI', lgdCode: '733', nameEn: 'Tenkasi', nameTa: 'தென்காசி', approxLat: 8.959, approxLng: 77.3152, aliases: ['Thenkasi'] },
  { id: 'TN-D-THANJAVUR', lgdCode: '587', nameEn: 'Thanjavur', nameTa: 'தஞ்சாவூர்', approxLat: 10.787, approxLng: 79.1378, aliases: ['Tanjore', 'தஞ்சை'] },
  { id: 'TN-D-THENI', lgdCode: '588', nameEn: 'Theni', nameTa: 'தேனி', approxLat: 10.0104, approxLng: 77.4768, aliases: ['Theni District'] },
  { id: 'TN-D-THOOTHUKUDI', lgdCode: '594', nameEn: 'Thoothukudi', nameTa: 'தூத்துக்குடி', approxLat: 8.7642, approxLng: 78.1348, aliases: ['Tuticorin', 'Thoothukkudi'] },
  { id: 'TN-D-TIRUCHIRAPPALLI', lgdCode: '591', nameEn: 'Tiruchirappalli', nameTa: 'திருச்சிராப்பள்ளி', approxLat: 10.7905, approxLng: 78.7047, aliases: ['Trichy', 'Tiruchy', 'திருச்சி'] },
  { id: 'TN-D-TIRUNELVELI', lgdCode: '592', nameEn: 'Tirunelveli', nameTa: 'திருநெல்வேலி', approxLat: 8.7139, approxLng: 77.7567, aliases: ['Nellai', 'நெல்லை'] },
  { id: 'TN-D-TIRUPATHUR', lgdCode: '732', nameEn: 'Tirupathur', nameTa: 'திருப்பத்தூர்', approxLat: 12.495, approxLng: 78.5678, aliases: ['Tiruppattur'] },
  { id: 'TN-D-TIRUPPUR', lgdCode: '634', nameEn: 'Tiruppur', nameTa: 'திருப்பூர்', approxLat: 11.1085, approxLng: 77.3411, aliases: ['Tirupur'] },
  { id: 'TN-D-TIRUVALLUR', lgdCode: '589', nameEn: 'Tiruvallur', nameTa: 'திருவள்ளூர்', approxLat: 13.1431, approxLng: 79.9086, aliases: ['Thiruvallur'] },
  { id: 'TN-D-TIRUVANNAMALAI', lgdCode: '590', nameEn: 'Tiruvannamalai', nameTa: 'திருவண்ணாமலை', approxLat: 12.2253, approxLng: 79.0747, aliases: ['Thiruvannamalai', 'TV Malai'] },
  { id: 'TN-D-TIRUVARUR', lgdCode: '593', nameEn: 'Tiruvarur', nameTa: 'திருவாரூர்', approxLat: 10.7661, approxLng: 79.6344, aliases: ['Thiruvarur'] },
  { id: 'TN-D-VELLORE', lgdCode: '595', nameEn: 'Vellore', nameTa: 'வேலூர்', approxLat: 12.9165, approxLng: 79.1325, aliases: ['Vellore District'] },
  { id: 'TN-D-VILUPPURAM', lgdCode: '596', nameEn: 'Viluppuram', nameTa: 'விழுப்புரம்', approxLat: 11.9401, approxLng: 79.4861, aliases: ['Villupuram'] },
  { id: 'TN-D-VIRUDHUNAGAR', lgdCode: '597', nameEn: 'Virudhunagar', nameTa: 'விருதுநகர்', approxLat: 9.568, approxLng: 77.9624, aliases: ['Virudhunagar District'] },
];

// Revenue Hierarchy: Taluks (separate from Development Blocks)
export const TN_TALUKS: GeoTaluk[] = [
  { id: 'TN-T-DPI-01', districtId: 'TN-D-DHARMAPURI', officialCode: '057101', nameEn: 'Dharmapuri', nameTa: 'தருமபுரி', approxLat: 12.1211, approxLng: 78.1582 },
  { id: 'TN-T-DPI-02', districtId: 'TN-D-DHARMAPURI', officialCode: '057102', nameEn: 'Palacode', nameTa: 'பாலக்கோடு', approxLat: 12.3036, approxLng: 78.0819 },
  { id: 'TN-T-DPI-03', districtId: 'TN-D-DHARMAPURI', officialCode: '057103', nameEn: 'Pennagaram', nameTa: 'பென்னாகரம்', approxLat: 12.1286, approxLng: 77.8994 },
  { id: 'TN-T-DPI-04', districtId: 'TN-D-DHARMAPURI', officialCode: '057104', nameEn: 'Nallampalli', nameTa: 'நல்லம்பள்ளி', approxLat: 12.043, approxLng: 78.124 },
  { id: 'TN-T-DPI-05', districtId: 'TN-D-DHARMAPURI', officialCode: '057105', nameEn: 'Karimangalam', nameTa: 'காரிமங்கலம்', approxLat: 12.3025, approxLng: 78.2065 },
  { id: 'TN-T-DPI-06', districtId: 'TN-D-DHARMAPURI', officialCode: '057106', nameEn: 'Harur', nameTa: 'அரூர்', approxLat: 12.0497, approxLng: 78.4856 },
  { id: 'TN-T-DPI-07', districtId: 'TN-D-DHARMAPURI', officialCode: '057107', nameEn: 'Pappireddipatti', nameTa: 'பாப்பிரெட்டிப்பட்டி', approxLat: 11.9125, approxLng: 78.3665 },
  { id: 'TN-T-KRI-01', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057701', nameEn: 'Krishnagiri', nameTa: 'கிருஷ்ணகிரி', approxLat: 12.5186, approxLng: 78.2137 },
  { id: 'TN-T-KRI-02', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057702', nameEn: 'Hosur', nameTa: 'ஓசூர்', approxLat: 12.7409, approxLng: 77.8253 },
  { id: 'TN-T-KRI-03', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057703', nameEn: 'Denkanikottai', nameTa: 'தேன்கனிக்கோட்டை', approxLat: 12.529, approxLng: 77.786 },
  { id: 'TN-T-KRI-04', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057704', nameEn: 'Pochampalli', nameTa: 'போச்சம்பள்ளி', approxLat: 12.3302, approxLng: 78.3688 },
  { id: 'TN-T-KRI-05', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057705', nameEn: 'Uthangarai', nameTa: 'ஊத்தங்கரை', approxLat: 12.2667, approxLng: 78.5333 },
  { id: 'TN-T-KRI-06', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057706', nameEn: 'Bargur', nameTa: 'பர்கூர்', approxLat: 12.5364, approxLng: 78.3569 },
  { id: 'TN-T-KRI-07', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057707', nameEn: 'Shoolagiri', nameTa: 'சூளகிரி', approxLat: 12.662, approxLng: 78.006 },
  { id: 'TN-T-KRI-08', districtId: 'TN-D-KRISHNAGIRI', officialCode: '057708', nameEn: 'Anchetty', nameTa: 'அஞ்செட்டி', approxLat: 12.345, approxLng: 77.742 },
  ...TN_38_DISTRICTS.filter((d) => d.id !== 'TN-D-DHARMAPURI' && d.id !== 'TN-D-KRISHNAGIRI').map((d) => ({
    id: `TN-T-${d.lgdCode}-01`,
    districtId: d.id,
    officialCode: `${d.lgdCode}01`,
    nameEn: d.nameEn,
    nameTa: d.nameTa,
    approxLat: d.approxLat,
    approxLng: d.approxLng,
  })),
];

// Rural Local Government Hierarchy: Development Blocks (separate from Revenue Taluks)
export const TN_DEVELOPMENT_BLOCKS: GeoDevelopmentBlock[] = [
  { id: 'TN-B-DPI-01', districtId: 'TN-D-DHARMAPURI', lgdCode: '5871', nameEn: 'Dharmapuri', nameTa: 'தருமபுரி' },
  { id: 'TN-B-DPI-02', districtId: 'TN-D-DHARMAPURI', lgdCode: '5872', nameEn: 'Nallampalli', nameTa: 'நல்லம்பள்ளி' },
  { id: 'TN-B-DPI-03', districtId: 'TN-D-DHARMAPURI', lgdCode: '5873', nameEn: 'Pennagaram', nameTa: 'பென்னாகரம்' },
  { id: 'TN-B-DPI-04', districtId: 'TN-D-DHARMAPURI', lgdCode: '5874', nameEn: 'Palacode', nameTa: 'பாலக்கோடு' },
  { id: 'TN-B-DPI-05', districtId: 'TN-D-DHARMAPURI', lgdCode: '5875', nameEn: 'Karimangalam', nameTa: 'காரிமங்கலம்' },
  { id: 'TN-B-DPI-06', districtId: 'TN-D-DHARMAPURI', lgdCode: '5876', nameEn: 'Harur', nameTa: 'அரூர்' },
  { id: 'TN-B-DPI-07', districtId: 'TN-D-DHARMAPURI', lgdCode: '5877', nameEn: 'Morappur', nameTa: 'மொரப்பூர்' },
  { id: 'TN-B-DPI-08', districtId: 'TN-D-DHARMAPURI', lgdCode: '5878', nameEn: 'Pappireddipatti', nameTa: 'பாப்பிரெட்டிப்பட்டி' },
  { id: 'TN-B-DPI-09', districtId: 'TN-D-DHARMAPURI', lgdCode: '5879', nameEn: 'Eriyur', nameTa: 'ஏரியூர்' },
  { id: 'TN-B-DPI-10', districtId: 'TN-D-DHARMAPURI', lgdCode: '5880', nameEn: 'Kadathur', nameTa: 'கடத்தூர்' },
  { id: 'TN-B-KRI-01', districtId: 'TN-D-KRISHNAGIRI', lgdCode: '5911', nameEn: 'Krishnagiri', nameTa: 'கிருஷ்ணகிரி' },
  { id: 'TN-B-KRI-02', districtId: 'TN-D-KRISHNAGIRI', lgdCode: '5912', nameEn: 'Hosur', nameTa: 'ஓசூர்' },
  { id: 'TN-B-KRI-03', districtId: 'TN-D-KRISHNAGIRI', lgdCode: '5913', nameEn: 'Kaveripattinam', nameTa: 'காவேரிப்பட்டினம்' },
  { id: 'TN-B-KRI-04', districtId: 'TN-D-KRISHNAGIRI', lgdCode: '5914', nameEn: 'Bargur', nameTa: 'பர்கூர்' },
  { id: 'TN-B-KRI-05', districtId: 'TN-D-KRISHNAGIRI', lgdCode: '5915', nameEn: 'Shoolagiri', nameTa: 'சூளகிரி' },
];

export const TN_VILLAGE_PANCHAYATS: GeoVillagePanchayat[] = [
  { id: 'TN-VP-DPI-001', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-02', lgdCode: '224501', nameEn: 'Adhiyamankottai', nameTa: 'அதியமான்கோட்டை' },
  { id: 'TN-VP-DPI-002', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-02', lgdCode: '224502', nameEn: 'Nallampalli', nameTa: 'நல்லம்பள்ளி' },
  { id: 'TN-VP-DPI-003', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-02', lgdCode: '224503', nameEn: 'Indur', nameTa: 'இண்டூர்' },
  { id: 'TN-VP-DPI-004', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-04', lgdCode: '224601', nameEn: 'Mallapuram', nameTa: 'மல்லாபுரம்' },
  { id: 'TN-VP-DPI-005', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-04', lgdCode: '224602', nameEn: 'Marandahalli', nameTa: 'மாரண்டஹள்ளி' },
  { id: 'TN-VP-DPI-006', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-05', lgdCode: '224701', nameEn: 'Periyanahalli', nameTa: 'பெரியானஹள்ளி' },
  { id: 'TN-VP-DPI-007', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-03', lgdCode: '224801', nameEn: 'Hogenakkal', nameTa: 'ஒகேனக்கல்' },
  { id: 'TN-VP-DPI-008', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-07', lgdCode: '224901', nameEn: 'Morappur', nameTa: 'மொரப்பூர்' },
  { id: 'TN-VP-KRI-001', districtId: 'TN-D-KRISHNAGIRI', blockId: 'TN-B-KRI-03', lgdCode: '225101', nameEn: 'Kaveripattinam', nameTa: 'காவேரிப்பட்டினம்' },
  { id: 'TN-VP-KRI-002', districtId: 'TN-D-KRISHNAGIRI', blockId: 'TN-B-KRI-02', lgdCode: '225201', nameEn: 'Bagalur', nameTa: 'பாகலூர்' },
];

export const TN_HABITATIONS: GeoHabitation[] = [
  { id: 'TN-HAB-DPI-001', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-02', panchayatId: 'TN-VP-DPI-001', nameEn: 'Adhiyamankottai East', nameTa: 'அதியமான்கோட்டை கிழக்கு' },
  { id: 'TN-HAB-DPI-002', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-02', panchayatId: 'TN-VP-DPI-002', nameEn: 'Nallampalli Pudur', nameTa: 'நல்லம்பள்ளி புதூர்' },
  { id: 'TN-HAB-DPI-003', districtId: 'TN-D-DHARMAPURI', blockId: 'TN-B-DPI-04', panchayatId: 'TN-VP-DPI-004', nameEn: 'Mallapuram Colony', nameTa: 'மல்லாபுரம் காலனி' },
  { id: 'TN-HAB-KRI-001', districtId: 'TN-D-KRISHNAGIRI', blockId: 'TN-B-KRI-03', panchayatId: 'TN-VP-KRI-001', nameEn: 'Paiyur', nameTa: 'பையூர்' },
];

export const TN_URBAN_LOCAL_BODIES: GeoUrbanLocalBody[] = [
  { id: 'TN-ULB-CHN-01', districtId: 'TN-D-CHENNAI', ulbType: 'MUNICIPAL_CORPORATION', lgdCode: '252699', nameEn: 'Greater Chennai Corporation', nameTa: 'பெருநகர சென்னை மாநகராட்சி' },
  { id: 'TN-ULB-DPI-01', districtId: 'TN-D-DHARMAPURI', ulbType: 'MUNICIPALITY', lgdCode: '252811', nameEn: 'Dharmapuri Municipality', nameTa: 'தருமபுரி நகராட்சி' },
  { id: 'TN-ULB-DPI-02', districtId: 'TN-D-DHARMAPURI', ulbType: 'TOWN_PANCHAYAT', lgdCode: '252812', nameEn: 'Palacode Town Panchayat', nameTa: 'பாலக்கோடு பேரூராட்சி' },
  { id: 'TN-ULB-DPI-03', districtId: 'TN-D-DHARMAPURI', ulbType: 'TOWN_PANCHAYAT', lgdCode: '252813', nameEn: 'Karimangalam Town Panchayat', nameTa: 'காரிமங்கலம் பேரூராட்சி' },
  { id: 'TN-ULB-KRI-01', districtId: 'TN-D-KRISHNAGIRI', ulbType: 'MUNICIPAL_CORPORATION', lgdCode: '252901', nameEn: 'Hosur City Municipal Corporation', nameTa: 'ஓசூர் மாநகராட்சி' },
];

// Validated cross-hierarchy mapping (non-1:1)
export const TN_GEO_MAPPINGS: Array<{ panchayatId: string; blockId: string; talukId: string; verified: boolean }> = [
  { panchayatId: 'TN-VP-DPI-002', blockId: 'TN-B-DPI-02', talukId: 'TN-T-DPI-04', verified: true },
  { panchayatId: 'TN-VP-DPI-008', blockId: 'TN-B-DPI-07', talukId: 'TN-T-DPI-06', verified: true },
];

export const DEFAULT_DISTRICT: GeoDistrict =
  TN_38_DISTRICTS.find((d) => d.id === 'TN-D-DHARMAPURI') || TN_38_DISTRICTS[0];

export function createDefaultGeo(districtHint?: string): GeoSelectionValue {
  const match = districtHint
    ? TN_38_DISTRICTS.find(
        (d) =>
          d.id === districtHint ||
          d.nameEn.toUpperCase() === districtHint.toUpperCase() ||
          d.nameTa === districtHint
      ) || DEFAULT_DISTRICT
    : DEFAULT_DISTRICT;
  return {
    areaType: 'RURAL',
    districtId: match.id,
    districtNameEn: match.nameEn,
    districtNameTa: match.nameTa,
    approxLat: match.approxLat,
    approxLng: match.approxLng,
  };
}

export function getDistrictById(id: string): GeoDistrict | undefined {
  return TN_38_DISTRICTS.find((d) => d.id === id);
}

export function resolvePanchayatContext(panchayatId: string) {
  const panchayat = TN_VILLAGE_PANCHAYATS.find((p) => p.id === panchayatId);
  if (!panchayat) return null;
  const block = TN_DEVELOPMENT_BLOCKS.find((b) => b.id === panchayat.blockId);
  const district = getDistrictById(panchayat.districtId);
  const mapping = TN_GEO_MAPPINGS.find((m) => m.panchayatId === panchayatId && m.verified);
  const validatedTaluk = mapping ? TN_TALUKS.find((t) => t.id === mapping.talukId) : undefined;
  return { panchayat, block, district, validatedTaluk };
}

// Pre-built flat bilingual search index (replaces 5 repeated entity loops)
const GEO_SEARCH_INDEX: Array<{ haystack: string; hit: GeoSearchHit }> = (() => {
  const rows: Array<{ haystack: string; hit: GeoSearchHit }> = [];
  for (const d of TN_38_DISTRICTS) {
    rows.push({
      haystack: [d.nameEn, d.nameTa, d.lgdCode, ...d.aliases].join(' ').toLowerCase(),
      hit: {
        entityType: 'district',
        id: d.id,
        nameEn: d.nameEn,
        nameTa: d.nameTa,
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        areaClass: 'RURAL',
        officialCode: d.lgdCode,
      },
    });
  }
  for (const vp of TN_VILLAGE_PANCHAYATS) {
    const d = getDistrictById(vp.districtId);
    if (!d) continue;
    rows.push({
      haystack: `${vp.nameEn} ${vp.nameTa} ${vp.lgdCode}`.toLowerCase(),
      hit: {
        entityType: 'village_panchayat',
        id: vp.id,
        nameEn: vp.nameEn,
        nameTa: vp.nameTa,
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        blockId: vp.blockId,
        panchayatId: vp.id,
        areaClass: 'RURAL',
        officialCode: vp.lgdCode,
      },
    });
  }
  for (const h of TN_HABITATIONS) {
    const d = getDistrictById(h.districtId);
    if (!d) continue;
    rows.push({
      haystack: `${h.nameEn} ${h.nameTa}`.toLowerCase(),
      hit: {
        entityType: 'habitation',
        id: h.id,
        nameEn: h.nameEn,
        nameTa: h.nameTa,
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        blockId: h.blockId,
        panchayatId: h.panchayatId,
        areaClass: 'RURAL',
      },
    });
  }
  for (const t of TN_TALUKS) {
    const d = getDistrictById(t.districtId);
    if (!d) continue;
    rows.push({
      haystack: `${t.nameEn} ${t.nameTa}`.toLowerCase(),
      hit: {
        entityType: 'taluk',
        id: t.id,
        nameEn: t.nameEn,
        nameTa: t.nameTa,
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        areaClass: 'REVENUE',
        officialCode: t.officialCode,
      },
    });
  }
  for (const u of TN_URBAN_LOCAL_BODIES) {
    const d = getDistrictById(u.districtId);
    if (!d) continue;
    rows.push({
      haystack: `${u.nameEn} ${u.nameTa}`.toLowerCase(),
      hit: {
        entityType: 'urban_local_body',
        id: u.id,
        nameEn: u.nameEn,
        nameTa: u.nameTa,
        districtId: d.id,
        districtNameEn: d.nameEn,
        districtNameTa: d.nameTa,
        areaClass: 'URBAN',
        officialCode: u.lgdCode,
      },
    });
  }
  return rows;
})();

export function searchGeoLocations(query: string, limit = 12): GeoSearchHit[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits: GeoSearchHit[] = [];
  for (const row of GEO_SEARCH_INDEX) {
    if (row.haystack.includes(needle)) {
      hits.push(row.hit);
      if (hits.length >= limit) break;
    }
  }
  return hits;
}

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function detectGpsDistrictMismatch(lat: number, lng: number, districtId: string): string | undefined {
  const d = getDistrictById(districtId);
  if (!d) return undefined;
  const distKm = Math.round(haversineKm(lat, lng, d.approxLat, d.approxLng));
  if (distKm > 90) {
    return `GPS coordinates appear ~${distKm} km away from ${d.nameEn}. Please confirm your selected administrative location.`;
  }
  return undefined;
}

export function rankByProximity<T extends { district: string; taluk?: string }>(
  items: T[],
  targetDistrictHint: string
): T[] {
  const origin = createDefaultGeo(targetDistrictHint);
  const score = (item: T): number => {
    const tMatch = item.taluk
      ? TN_TALUKS.find((t) => t.nameEn.toLowerCase() === item.taluk?.toLowerCase())
      : undefined;
    if (tMatch && tMatch.approxLat !== undefined && tMatch.approxLng !== undefined) {
      return haversineKm(origin.approxLat, origin.approxLng, tMatch.approxLat, tMatch.approxLng);
    }
    const dMatch = TN_38_DISTRICTS.find((d) => d.nameEn.toLowerCase() === item.district.toLowerCase());
    if (dMatch) {
      return haversineKm(origin.approxLat, origin.approxLng, dMatch.approxLat, dMatch.approxLng);
    }
    return 9999;
  };
  return [...items].sort((a, b) => score(a) - score(b));
}

export function formatGeoSummary(sel: GeoSelectionValue, lang: 'ta' | 'en' = 'en'): string {
  const parts: string[] = [];
  if (sel.habitationNameEn) parts.push(sel.habitationNameEn);
  if (sel.panchayatNameEn) parts.push(sel.panchayatNameEn);
  if (sel.ulbNameEn) parts.push(sel.ulbNameEn);
  if (sel.wardOrLocality) parts.push(sel.wardOrLocality);
  if (sel.blockNameEn) parts.push(`${sel.blockNameEn} Block`);
  if (sel.talukNameEn) parts.push(`${sel.talukNameEn} Taluk`);
  parts.push(lang === 'ta' ? sel.districtNameTa : sel.districtNameEn);
  return parts.join(', ');
}

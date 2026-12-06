(function () {
  // Fine-grained multi-level directory taxonomy for Character Prompt Studio (3-4 levels)
  // Every one of the 57 legacy leaf IDs is preserved as the immediate parent folder of its 2-4 fine leaves.
  // Every curated item maps 1-to-1 to exactly one fine leaf (4-10 items per leaf).

  function leaf(id, title, ids, desc) {
    const idSet = new Set(ids);
    const node = { id, title, match: (it) => idSet.has(it.id) || it.leaf === id };
    if (desc) node.desc = desc;
    return node;
  }

  const TREE = [
    {
      id: 'hair',
      icon: '💇',
      title: '发型与发色',
      desc: '女发 / 男发与中性 / 刘海 / 发色',
      children: [
        {
          id: 'hair_female',
          title: '女发造型',
          desc: '短发、长发、马尾、编发盘发、卷发',
          children: [
            {
              id: 'hair_f_short',
              title: '短发与波波头',
              desc: '波波头齐耳短发 / 精灵碎发与短卷',
              children: [
                leaf('hair_f_short_bob', '齐耳、齐颈与波波头', [
                  'hair_bob', 'm_hair_fluffy_bob', 'e4_hair_ear_bob', 'e4_hair_clavicle',
                  'e4_hair_inward_bob', 'e4_hair_blunt_neck', 'e4_hair_sassoon', 'e4_hair_chin_straight',
                ]),
                leaf('hair_f_short_pixie', '精灵短发、碎发与短卷', [
                  'hair_very_short', 'hair_fluffy_curls', 'e4_hair_elf_crop', 'e4_hair_finger_wave_short',
                  'e4_hair_mullet_fem', 'e4_hair_feather_short', 'e4_hair_flipped_mushroom', 'e4_hair_wet_messy_short',
                ]),
              ],
            },
            {
              id: 'hair_f_long',
              title: '中长发与飘逸长发',
              desc: '顺滑直发齐腰 / 层次披肩与飘逸',
              children: [
                leaf('hair_f_long_straight', '齐肩、及腰与黑长直', [
                  'hair_medium', 'hair_long', 'hair_very_long', 'hair_straight_silky',
                  'e4_hair_floor_cascade', 'e4_hair_straight_inward', 'e4_hair_classical_part',
                  'e4_hair_waist_center', 'e4_hair_sidelocks_long',
                ]),
                leaf('hair_f_long_layered', '蓬松层次、披肩与飘逸长发', [
                  'hair_windswept', 'e4_hair_feathered_long', 'e4_hair_one_shoulder', 'e4_hair_damp_long',
                  'e4_hair_airy_voluminous', 'e4_hair_floating_magic', 'e4_hair_high_crown', 'e4_hair_soft_wave_ends',
                ]),
              ],
            },
            {
              id: 'hair_f_ponytail',
              title: '马尾与双马尾',
              desc: '高马尾战马尾 / 低侧马尾半扎 / 双马尾',
              children: [
                leaf('hair_f_pony_high', '高马尾、战马尾与丝带马尾', [
                  'hair_high_ponytail', 'e4_hair_messy_high_pony', 'e4_hair_ribbon_pony',
                  'e4_hair_battle_pony', 'e4_hair_bubble_pony', 'e4_hair_wrapped_pony',
                ]),
                leaf('hair_f_pony_low', '低马尾、侧马尾与公主半扎', [
                  'hair_side_ponytail', 'hair_half_up', 'hair_low_ponytail',
                  'e4_hair_side_low_pony', 'e4_hair_loose_low_pony', 'e4_hair_layered_pony',
                ]),
                leaf('hair_f_twintails', '双马尾与双丸子长马尾', [
                  'hair_twintails', 'e4_hair_low_twintails', 'e4_hair_wavy_twintails',
                  'e4_hair_odango_twintails', 'e4_hair_half_twintails',
                ]),
              ],
            },
            {
              id: 'hair_f_braid_bun',
              title: '麻花辫与优雅盘发',
              desc: '经典麻花 / 细辫花环 / 丸子头 / 古风宫廷盘发',
              children: [
                leaf('hair_f_braids_main', '经典麻花辫与鱼骨蝎子辫', [
                  'hair_single_braid', 'hair_twin_braids', 'hair_fishtail',
                  'e4_hair_dutch_braid', 'e4_hair_four_strand', 'e4_hair_loose_side_braid',
                ]),
                leaf('hair_f_braids_accent', '细辫、公主编发与花环辫', [
                  'hair_braided_crown', 'm_hair_braid_mini', 'm_hair_ribbon_braid',
                  'e4_hair_halo_twin_braid', 'e4_hair_half_princess_braid', 'e4_hair_micro_beaded_braids',
                ]),
                leaf('hair_f_buns_casual', '丸子头、双丸子与苹果头', [
                  'hair_bun', 'hair_double_bun', 'hair_messy_bun',
                  'e4_hair_messy_bun_strands', 'e4_hair_apple_sprout',
                ]),
                leaf('hair_f_updo_classic', '复古宫廷盘发与中式古风髻', [
                  'e4_hair_french_twist', 'e4_hair_victorian_updo', 'e4_hair_wangxian_bun', 'e4_hair_tang_updo',
                ]),
              ],
            },
            {
              id: 'hair_f_curls',
              title: '卷发与大波浪',
              desc: '大波浪水波纹 / 螺旋大小姐卷与羊毛卷',
              children: [
                leaf('hair_f_curls_wave', '大波浪、水波纹与港风微卷', [
                  'hair_wavy', 'e4_hair_water_wave', 'e4_hair_diva_waves', 'e4_hair_cloud_curls',
                  'e4_hair_mermaid_waves', 'e4_hair_hk_retro_waves', 'e4_hair_sea_breeze_waves',
                ]),
                leaf('hair_f_curls_tight', '螺旋大小姐卷、羊毛卷与细小卷', [
                  'hair_drill', 'e4_hair_wool_curls', 'e4_hair_tight_ringlets', 'e4_hair_hippie_curls',
                  'e4_hair_lion_mane', 'e4_hair_princess_crimped', 'e4_hair_twin_drills',
                ]),
              ],
            },
          ],
        },
        {
          id: 'hair_male',
          title: '男发与中性酷飒',
          desc: '少年短发、狼尾背头、男性长发与束发',
          children: [
            {
              id: 'hair_m_short',
              title: '男发短发、背头与狼尾',
              desc: '碎盖圆寸 / 狼尾侧铲 / 绅士背头油头',
              children: [
                leaf('hair_m_short_clean', '少年碎盖、逗号刘海与圆寸', [
                  'm_hair_spiky_boy', 'e4_hair_m_comma', 'e4_hair_m_textured_crop',
                  'e4_hair_m_bedhead', 'e4_hair_m_buzzcut', 'e4_hair_m_fade_cut',
                ]),
                leaf('hair_m_short_cool', '狼尾、侧铲、斜庞克与小揪揪', [
                  'hair_wolf_cut', 'hair_undercut', 'e4_hair_m_topknot_short',
                  'e4_hair_m_emo_sweep', 'e4_hair_m_streaked_wolf',
                ]),
                leaf('hair_m_short_gentle', '绅士背头、偏分油头与文艺微卷', [
                  'hair_slicked_back', 'm_hair_gray_salt', 'e4_hair_m_sidepart_pomade',
                  'e4_hair_m_center_wavy', 'e4_hair_m_greek_curls', 'e4_hair_m_wet_slick',
                ]),
              ],
            },
            {
              id: 'hair_m_long',
              title: '男性长发与束发',
              desc: '侠客马尾与编发 / 披肩长发与贵族卷',
              children: [
                leaf('hair_m_long_tied', '半扎束发、侠客马尾与编发', [
                  'm_hair_long_man', 'e4_hair_m_high_pony', 'e4_hair_m_side_braid',
                  'e4_hair_m_elf_halfbraid', 'e4_hair_m_low_bun', 'e4_hair_m_temple_braids',
                ]),
                leaf('hair_m_long_loose', '披肩长发、贵族微卷与长狼尾', [
                  'e4_hair_m_noble_waves', 'e4_hair_m_waist_straight', 'e4_hair_m_rugged_long',
                  'e4_hair_m_long_wolf', 'e4_hair_m_chin_wavy',
                ]),
              ],
            },
          ],
        },
        {
          id: 'hair_bangs',
          title: '刘海与鬓发修饰',
          desc: '齐刘海空气刘海 / 斜分八字 / 公主切呆毛',
          children: [
            leaf('hair_bangs_straight', '齐刘海、空气刘海与眉上碎发', [
              'hair_blunt_bangs', 'hair_air_bangs', 'hair_choppy_bangs', 'e4_hair_barcode_bangs',
              'e4_hair_micro_bangs', 'e4_hair_curly_bangs', 'e4_hair_wet_forehead_bangs',
            ]),
            leaf('hair_bangs_parted', '斜刘海、八字龙须与大偏分', [
              'hair_swept_bangs', 'hair_curtain_bangs', 'e4_hair_dragon_whisker',
              'e4_hair_comma_bangs', 'e4_hair_s_curve_bangs', 'e4_hair_no_bangs_slick',
            ]),
            leaf('hair_bangs_special', '公主切、遮眼、呆毛与长鬓发', [
              'hair_hime_cut', 'hair_ahoge', 'hair_over_one_eye', 'hair_sidelocks',
              'e4_hair_heart_ahoge', 'e4_hair_colored_bang_lock', 'e4_hair_antenna_sidelocks',
            ]),
          ],
        },
        {
          id: 'hair_color',
          title: '发色与挑染渐变',
          desc: '浅色系、深色暖色系、渐变与双色挑染',
          children: [
            {
              id: 'hair_c_light',
              title: '浅色系发色',
              desc: '银白铂金奶茶 / 粉紫薄荷浅蓝',
              children: [
                leaf('hair_c_light_pale', '银白、铂金与浅米奶茶色', [
                  'hair_silver', 'hair_blonde', 'm_hair_olive_blonde', 'e4_hair_c_ivory',
                  'e4_hair_c_moon_silver', 'e4_hair_c_butter_blonde', 'e4_hair_c_pearl_iridescent',
                  'e4_hair_c_milk_tea', 'e4_hair_c_stardust_beige',
                ]),
                leaf('hair_c_light_pastel', '粉红、淡紫、薄荷与浅冰蓝', [
                  'hair_lavender', 'hair_sakura_pink', 'm_hair_ice_blue', 'e4_hair_c_champagne_rose',
                  'e4_hair_c_mint', 'e4_hair_c_peach', 'e4_hair_c_mist_blue', 'e4_hair_c_lilac',
                  'e4_hair_c_aurora_cyan',
                ]),
              ],
            },
            {
              id: 'hair_c_dark',
              title: '深色与暖色系发色',
              desc: '乌黑棕栗焦糖 / 酒红深蓝墨绿暗紫',
              children: [
                leaf('hair_c_dark_natural', '乌黑、烟灰与棕栗焦糖系', [
                  'hair_black', 'hair_chestnut', 'hair_ash_brown', 'hair_auburn',
                  'm_hair_coral_orange', 'e4_hair_c_caramel', 'e4_hair_c_dark_tea',
                  'e4_hair_c_charcoal', 'e4_hair_c_honey_brown',
                ]),
                leaf('hair_c_dark_jewel', '酒红、深蓝、墨绿与暗紫系', [
                  'hair_crimson', 'hair_navy', 'hair_emerald', 'hair_teal',
                  'm_hair_plum_black', 'e4_hair_c_deep_violet', 'e4_hair_c_moss_green',
                  'e4_hair_c_abyss_blue', 'e4_hair_c_burgundy',
                ]),
              ],
            },
            {
              id: 'hair_c_multi',
              title: '渐变、挂耳染与双色发',
              desc: '发尾渐变多色渐层 / 挂耳染阴阳挑染',
              children: [
                leaf('hair_c_multi_grad', '发尾渐变、裙摆染与多色渐层', [
                  'hair_gradient', 'e4_hair_m_aurora_grad', 'e4_hair_m_hem_dip', 'e4_hair_m_shadow_root',
                  'e4_hair_m_flame_grad', 'e4_hair_m_starry_grad', 'e4_hair_m_sunset_grad',
                ]),
                leaf('hair_c_multi_highlight', '挂耳染、阴阳双色与额前挑染', [
                  'hair_inner_color', 'hair_two_tone', 'hair_streaks', 'e4_hair_m_money_piece',
                  'e4_hair_m_white_single_red', 'e4_hair_m_glow_tips', 'e4_hair_m_cruella_patch',
                ]),
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'outfit',
      icon: '👗',
      title: '服饰穿搭',
      desc: '套装廓形 / 二次元少女 / 领口 / 袖型 / 裙裤 / 装饰',
      children: [
        {
          id: 'out_sets',
          title: '套装与整体廓形',
          desc: '欧式奇幻、冒险披风、餐馆职业、东方与现代',
          children: [
            {
              id: 'out_s_fantasy',
              title: '欧式礼服与哥特奇幻',
              desc: '宫廷礼裙 / 哥特吸血鬼长袍 / 胸衣燕尾短外套',
              children: [
                leaf('out_s_fantasy_court', '维多利亚、洛可可与宫廷礼裙', [
                  'out_victorian_dress', 'out_evening_gown', 'out_dress_empire', 'out_dress_slip',
                  'e5_out_rococo_gown', 'e5_out_baroque_brocade', 'e5_out_opera_diva',
                  'e5_out_edwardian_tea', 'e5_out_elven_leaf_dress',
                ]),
                leaf('out_s_fantasy_goth', '哥特暗黑、吸血鬼、修女与长袍', [
                  'out_gothic_lolita', 'out_nun_habit', 'e5_out_vampire_highcollar', 'e5_out_astrologer_robe',
                  'e5_out_gothic_longcoat', 'e5_out_noble_mage_cloak', 'e5_out_paladin_mantle',
                  'e5_out_necromancer_robe', 'e5_out_red_riding_cape',
                ]),
                leaf('out_s_fantasy_tailored', '胸衣、燕尾礼服、短外套与复古装', [
                  'out_corset', 'out_tailcoat', 'out_doublet', 'out_pelisse', 'out_bolero',
                  'out_shawl_lace', 'out_shorts_vintage', 'e5_out_harlequin_jester', 'e5_out_steam_waistcoat',
                ]),
              ],
            },
            {
              id: 'out_s_adventure',
              title: '中世纪冒险、法师袍与披风',
              desc: '骑士刺客战斗装 / 法师游侠诗人 / 旅人斗篷海盗',
              children: [
                leaf('out_s_adv_combat', '骑士盔甲、军官、刺客与佣兵装', [
                  'out_armor_knight', 'out_surcoat', 'out_coat_military', 'e5_out_mercenary_chain',
                  'e5_out_bounty_coat', 'e5_out_rogue_corset', 'e5_out_shadow_suit',
                  'e5_out_eastern_ronin', 'e5_out_rune_smith',
                ]),
                leaf('out_s_adv_magic', '法师长袍、游侠、德鲁伊与诗人装', [
                  'out_medieval_tunic', 'out_mage_robe', 'out_ranger_cloak', 'out_bard_outfit',
                  'out_vest_leather', 'e5_out_forest_ranger', 'e5_out_beast_tamer',
                  'e5_out_druid_moss', 'e5_out_mech_jacket',
                ]),
                leaf('out_s_adv_travel', '旅人斗篷、海盗与探险远行装', [
                  'out_chemise', 'out_cape_full', 'out_poncho', 'out_pirate_blouse', 'out_cloak_fur',
                  'out_cloak_tattered', 'e5_out_desert_nomad', 'e5_out_arctic_fur_coat',
                  'e5_out_pirate_captain', 'e5_out_archaeologist',
                ]),
              ],
            },
            {
              id: 'out_s_tavern',
              title: '餐馆、厨师与炼金职业装',
              desc: '厨师酒保甜点 / 女仆管家马甲 / 炼金农夫工装',
              children: [
                leaf('out_s_tav_kitchen', '厨师、甜点师、咖啡师与酒保', [
                  'out_chef_double', 'out_frilled_apron', 'out_apron_half', 'out_waiter_vest',
                  'e5_out_barista_apron', 'e5_out_bartender_garters', 'e5_out_patissier_set', 'e5_out_royal_chef',
                ]),
                leaf('out_s_tav_service', '女仆、管家、马甲与乡村正装', [
                  'out_waistcoat', 'out_dirndl', 'out_habit_scholar', 'e5_out_victorian_maid',
                  'e5_out_head_butler', 'e5_out_bookshop_tweed', 'e5_out_broker_trench', 'e5_out_coachman_coat',
                ]),
                leaf('out_s_tav_craft', '炼金草药、农夫花艺与工装', [
                  'out_alchemist_coat', 'out_overalls_farm', 'out_apothecary', 'out_jumpsuit_mech',
                  'out_poncho_rain', 'e5_out_florist_linen', 'e5_out_herb_forager', 'e5_out_harbor_fisherman',
                ]),
              ],
            },
            {
              id: 'out_s_east_modern',
              title: '东方传统、学院与复古现代',
              desc: '汉服旗袍 / 和服巫女 / 学院英伦 / 街头机能蒸汽',
              children: [
                leaf('out_s_east_hanfu', '汉服、旗袍、马面与民国装', [
                  'out_qipao_modern', 'out_hanfu_ruqun', 'out_robe_eastern', 'e5_out_neo_chinese_mamian',
                  'e5_out_tang_ruqun', 'e5_out_song_beizi', 'e5_out_ming_yunjian', 'e5_out_republic_student',
                ]),
                leaf('out_s_east_wa', '振袖和服、巫女、羽织与大正袴', [
                  'out_kimono_furisode', 'out_shrine_maiden', 'out_haori', 'out_taisho_hakama', 'e5_out_wa_modern_haori',
                ]),
                leaf('out_s_mod_preppy', '学院制服、英伦侦探与复古大衣', [
                  'out_sailor_uniform', 'out_blazer_academy', 'out_trench_coat', 'out_pinafore',
                  'e5_out_jk_blazer', 'e5_out_british_detective', 'e5_out_duffle_coat',
                  'e5_out_french_floral', 'e5_out_argyle_vest',
                ]),
                leaf('out_s_mod_casual_tech', '日常针织、街头机能与蒸汽废土', [
                  'out_cardigan', 'out_turtleneck', 'out_pants_wide', 'out_streetwear',
                  'out_steampunk_set', 'e5_out_cyber_pvc', 'e5_out_y2k_deconstructed', 'e5_out_wasteland_patch',
                ]),
              ],
            },
          ],
        },
        {
          id: 'out_anime_girl',
          title: '二次元少女穿搭',
          desc: '校园日常、春夏裙装、洛丽塔地雷、偶像幻想、泳装居家',
          children: [
            {
              id: 'out_g_campus',
              title: '校园制服与少女日常',
              desc: '水手服JK / 学院背带衬衫 / 卫衣棒球森女',
              children: [
                leaf('out_g_campus_sailor', '水手服、JK背心与海军西装', [
                  'e9_g_summer_sailor', 'e9_g_winter_sailor', 'e9_g_sailor_cardigan',
                  'e9_g_jk_sweater_vest', 'e9_g_peacoat_school', 'e9_g_oversized_blazer_mini',
                ]),
                leaf('out_g_campus_preppy', '学院背带裙、蝴蝶结衬衫与斗篷裙', [
                  'e9_g_pinafore_plaid', 'e9_g_bow_blouse_aline', 'e9_g_bolero_school',
                  'e9_g_suspender_culottes', 'e9_g_cropped_shirt_pleat', 'e9_g_preppy_cape_dress',
                ]),
                leaf('out_g_campus_daily', '卫衣棒球服、露肩毛衣与森女日常', [
                  'e9_g_hoodie_pleated', 'e9_g_varsity_pleated', 'e9_g_mori_layered',
                  'e9_g_breton_denim', 'e9_g_knit_offshoulder_skirt', 'e9_g_track_jacket_skirt',
                ]),
              ],
            },
            {
              id: 'out_g_casual',
              title: '春夏连衣裙与甜美约会',
              desc: '夏日吊带茶歇 / 泡泡袖蕾丝蛋糕裙 / 秋冬毛呢针织',
              children: [
                leaf('out_g_casual_summer', '夏日吊带、茶歇裙与衬衫牛仔裙', [
                  'e9_g_white_sundress', 'e9_g_gingham_tea_dress', 'e9_g_denim_overall_skirt',
                  'e9_g_halter_summer_dress', 'e9_g_floral_cardigan_dress', 'e9_g_shirt_dress_belted',
                ]),
                leaf('out_g_casual_sweet', '泡泡袖娃娃裙、波点、蕾丝与蛋糕裙', [
                  'e9_g_bardot_ruffle_dress', 'e9_g_babydoll_puff', 'e9_g_polka_dot_dress',
                  'e9_g_white_lace_fairy', 'e9_g_tiered_cake_dress', 'e9_g_ribbon_cami_dress',
                ]),
                leaf('out_g_casual_winter', '田园长裙与秋冬斗篷、毛呢针织裙', [
                  'e9_g_smocked_prairie', 'e9_g_winter_cape_coat', 'e9_g_shearling_plaid_set',
                  'e9_g_princess_wool_coat', 'e9_g_cableknit_dress', 'e9_g_christmas_velvet_dress',
                ]),
              ],
            },
            {
              id: 'out_g_subculture',
              title: '洛丽塔、地雷系与亚文化',
              desc: '各系洛丽塔与王子系 / 地雷量产天使 / 朋克Y2K芭蕾女仆',
              children: [
                leaf('out_g_sub_lolita', '甜美/古典/华和风/蒸汽洛丽塔与王子系', [
                  'e9_g_sweet_lolita', 'e9_g_classic_lolita', 'e9_g_qi_lolita', 'e9_g_wa_lolita',
                  'e9_g_sailor_lolita', 'e9_g_steampunk_lolita', 'e9_g_ouji_prince',
                ]),
                leaf('out_g_sub_jirai', '地雷系、量产型、天使界隈与辣妹梦核', [
                  'e9_g_jirai_kei', 'e9_g_ryousangata', 'e9_g_tenshi_kaiwai',
                  'e9_g_gyaru_kogyaru', 'e9_g_fairy_kei_pastel',
                ]),
                leaf('out_g_sub_punk_maid', '朋克、Y2K、芭蕾风、暗黑学院与女仆修女', [
                  'e9_g_punk_plaid_chains', 'e9_g_balletcore_tutu', 'e9_g_maid_cafe_short',
                  'e9_g_dark_nun_lolita', 'e9_g_y2k_cargo_mini', 'e9_g_dark_academia_girl',
                ]),
              ],
            },
            {
              id: 'out_g_idol_fantasy',
              title: '魔法少女、偶像与幻想少女',
              desc: '魔法偶像舞台 / 奇幻RPG职业少女 / 祭典旗袍童话人鱼',
              children: [
                leaf('out_g_idol_stage', '魔法少女、偶像打歌服、歌姬与魔术师', [
                  'e9_g_magical_girl_ribbon', 'e9_g_idol_plaid_stage', 'e9_g_starlight_diva',
                  'e9_g_cyber_virtual_idol', 'e9_g_circus_magician_girl',
                ]),
                leaf('out_g_idol_rpg', '魔女、牧师、女剑士、炼金与冒险少女', [
                  'e9_g_healer_priestess', 'e9_g_apprentice_witch', 'e9_g_valkyrie_skirt_armor',
                  'e9_g_kemono_cafe_maid', 'e9_g_alchemist_girl_short', 'e9_g_isekai_adventurer_girl',
                ]),
                leaf('out_g_idol_myth', '祭典浴衣、短旗袍、天使恶魔与童话人鱼', [
                  'e9_g_flower_fairy_mini', 'e9_g_summer_yukata', 'e9_g_kungfu_short_qipao',
                  'e9_g_angel_feather_dress', 'e9_g_imp_devil_dress', 'e9_g_mermaid_pearl_dress', 'e9_g_alice_wonderland',
                ]),
              ],
            },
            {
              id: 'out_g_season_home',
              title: '泳装、运动与居家休闲',
              desc: '泳装死库水浴衣 / 运动芭蕾花滑 / 睡衣居家与换季叠穿',
              children: [
                leaf('out_g_sea_swim', '泳装、死库水、海滩罩衫与温泉浴衣', [
                  'e9_g_frill_onepiece_swim', 'e9_g_sailor_swimsuit', 'e9_g_school_sukumizu',
                  'e9_g_beach_bikini_pareo', 'e9_g_onsen_yukata',
                ]),
                leaf('out_g_sea_sport', '运动服、网球社、芭蕾练功与花样滑冰', [
                  'e9_g_jp_gym_tracksuit', 'e9_g_tennis_club_set', 'e9_g_ballet_leotard_wrap', 'e9_g_figure_skating_dress',
                ]),
                leaf('out_g_sea_home', '居家睡裙、毛绒连体服与换季雨天叠穿', [
                  'e9_g_boyfriend_knit_dress', 'e9_g_lace_nightgown', 'e9_g_animal_plush_onesie',
                  'e9_g_oversized_tee_shorts', 'e9_g_silk_lounge_set', 'e9_g_oversize_hoodie_mini',
                  'e9_g_spring_vest_dress', 'e9_g_rainy_poncho_skirt', 'e9_g_winter_duffle_mini',
                ]),
              ],
            },
          ],
        },
        {
          id: 'out_collar',
          title: '领口结构',
          desc: '拉夫领、娃娃领、驳领、方领、露肩、立领兜帽',
          children: [
            {
              id: 'out_c_ruff',
              title: '复古翻领、拉夫领与贾博领饰',
              desc: '宫廷拉夫蕾丝领 / 水手娃娃领结 / 西装驳领与云肩',
              children: [
                leaf('out_c_ruff_court', '拉夫领、荷叶立领、蕾丝假领与伯莎领', [
                  'part_ruff_collar', 'part_jabot', 'part_collar_layered', 'm_part_lace_collar_detach',
                  'e5_part_victorian_highlace', 'e5_part_piecrust_collar', 'e5_part_bertha_collar',
                ]),
                leaf('out_c_ruff_tie', '水手领、娃娃领与领结领带系结', [
                  'part_sailor_collar', 'part_peter_pan', 'part_ascot', 'm_part_collar_bowtie',
                  'm_part_collar_necktie', 'e5_part_double_sailor', 'e5_part_pussybow_collar',
                ]),
                leaf('out_c_ruff_lapel', '西装戗驳领、青果领、风衣翻领与云肩', [
                  'part_collar_wing', 'e5_part_peak_lapel', 'e5_part_shawl_lapel',
                  'e5_part_puritan_collar', 'e5_part_trench_lapel', 'e5_part_cloud_collar',
                ]),
              ],
            },
            {
              id: 'out_c_neck',
              title: '立领、方领、露肩与兜帽',
              desc: '方领心形深V / 露肩挂脖镂空 / 立领交领与兜帽',
              children: [
                leaf('out_c_neck_open', '方领、U领、心形领、深V与船领', [
                  'part_square_neckline', 'part_sweetheart', 'part_cowl_neck', 'e5_part_deep_v',
                  'e5_part_boat_neck', 'e5_part_laced_vneck', 'e5_part_u_square_neck',
                ]),
                leaf('out_c_neck_cutout', '一字露肩、单肩、挂脖与胸前镂空', [
                  'part_off_shoulder', 'part_halter', 'part_keyhole', 'm_part_cape_ribbon_tie',
                  'e5_part_one_shoulder', 'e5_part_keyhole_neck',
                ]),
                leaf('out_c_neck_high_hood', '中式立领、交领、拉链毛绒高领与兜帽', [
                  'part_mandarin_collar', 'part_hood_down', 'part_hood_up', 'e5_part_zip_highneck',
                  'e5_part_fur_cowl', 'e5_part_fur_hood', 'e5_part_crossed_eastern',
                ]),
              ],
            },
          ],
        },
        {
          id: 'out_sleeve',
          title: '袖型结构（陌生袖型配图）',
          desc: '泡泡羊腿灯笼袖 / 喇叭蝙蝠振袖 / 分体挖肩与袖口',
          children: [
            leaf('out_sleeve_puff', '泡泡袖、羊腿袖、灯笼袖与花苞袖', [
              'part_leg_of_mutton', 'part_puff_sleeves', 'part_lantern_sleeves', 'part_juliet_sleeves',
              'part_slashed_sleeves', 'e5_part_flutter_sleeve', 'e5_part_tulip_sleeve', 'e5_part_puff_armwarmer',
            ]),
            leaf('out_sleeve_flare', '喇叭袖、蝙蝠袖、薄纱与东方广袖振袖', [
              'part_bell_sleeves', 'part_batwing', 'part_sleeves_trumpet', 'part_sleeves_sheer',
              'part_slit_sleeve', 'e5_part_lace_flared_34', 'e5_part_furisode_sleeve', 'e5_part_water_sleeve',
            ]),
            leaf('out_sleeve_split_cuff', '分体挖肩袖、护肩叠袖与袖口细节', [
              'part_detached_sleeves', 'part_ruffled_cuffs', 'part_sleeves_rolled', 'm_part_ribbon_lace_cuff',
              'e5_part_pauldron_sleeve', 'e5_part_cold_shoulder', 'e5_part_asym_single_sleeve', 'e5_part_ribbon_elbow',
            ]),
          ],
        },
        {
          id: 'out_skirt',
          title: '裙型下摆与裤装',
          desc: '百褶大摆伞裙 / 鱼尾开叉不对称 / 马裤袴裤工装裤',
          children: [
            leaf('out_skirt_full', '百褶裙、大摆伞裙、蛋糕裙与撑裙薄纱', [
              'part_pleated_skirt', 'part_tiered_skirt', 'part_circle_skirt', 'part_pleats_box',
              'e5_part_crinoline_aline', 'e5_part_vintage_swing', 'e5_part_tulle_fairy',
              'e5_part_mamian_skirt', 'e5_part_tartan_mini',
            ]),
            leaf('out_skirt_asym', '鱼尾裙、开叉、不对称摆与外罩裙纱', [
              'part_high_low_hem', 'part_mermaid_skirt', 'part_slit_skirt', 'part_bustle',
              'part_hem_scalloped', 'm_part_skirt_apron_wrap', 'm_part_skirt_apron_lace',
              'e5_part_pencil_slit', 'e5_part_swallowtail_ruffle',
            ]),
            leaf('out_skirt_pants', '复古马裤、阔腿袴裤、南瓜裤与工装裤', [
              'part_bloomers', 'part_breeches', 'e5_part_hakama_pants',
              'e5_part_cargo_joggers', 'e5_part_corduroy_flare', 'e5_part_riding_breeches',
            ]),
          ],
        },
        {
          id: 'out_deco',
          title: '局部披肩与衣饰细节',
          desc: '披肩披法 / 荷叶边蝴蝶结 / 绑带腰封 / 肩章盘扣徽章',
          children: [
            leaf('out_deco_cape', '短披肩、单肩披风、毛边与大佬披法', [
              'part_capelet', 'part_cape_asymmetric', 'm_pose_coat_shoulder',
              'm_part_cape_scallop', 'e5_part_feather_fur_trim', 'e5_part_ceremonial_sash',
            ]),
            leaf('out_deco_frill_bow', '荷叶边、蝴蝶结、飘带流苏与滚边', [
              'part_frills', 'part_bow_ribbon', 'part_gold_piping', 'part_apron_bow_back',
              'm_part_tassel_hem', 'e5_part_lace_back_panel', 'e5_part_tassel_hem',
              'e5_part_basque_peplum', 'e5_part_side_velvet_streamer',
            ]),
            leaf('out_deco_belt_lace', '束腰绑带、腰封腰链与皮革扣带背带', [
              'part_corset_lacing', 'part_obi_sash', 'part_ribbon_corset_back', 'part_buckle_straps',
              'm_part_suspenders', 'm_part_apron_pocket', 'm_part_belt_double', 'e5_part_waist_chain',
            ]),
            leaf('out_deco_hardware', '肩章、双排扣、盘扣、搭扣与袖扣徽章', [
              'part_epaulettes', 'part_double_breasted', 'part_frog_buttons', 'part_cufflinks',
              'part_pocket_square', 'e5_part_toggle_clasps', 'e5_part_cuff_studs', 'e5_part_embroidered_crest',
            ]),
          ],
        },
      ],
    },
    {
      id: 'acc',
      icon: '🧤',
      title: '鞋袜与配饰',
      desc: '鞋袜 / 帽子发饰 / 手套护臂 / 颈饰眼镜 / 道具',
      children: [
        {
          id: 'acc_shoes',
          title: '鞋履与过膝袜/吊袜带',
          desc: '单鞋凉鞋 / 长靴短靴 / 过膝袜吊袜带 / 丝袜中短袜',
          children: [
            leaf('acc_shoes_flats', '玛丽珍、牛津、芭蕾、凉鞋与木屐', [
              'acc_mary_janes', 'acc_spats', 'acc_ribbon_heels', 'acc_loafers_vintage',
              'acc_wooden_clogs', 'e6_acc_block_maryjanes', 'e6_acc_roman_sandals', 'e6_acc_velvet_ballet',
            ]),
            leaf('acc_shoes_boots', '绑带长靴、骑士马靴、猫跟短靴与厚底靴', [
              'acc_laceup_boots', 'acc_chelsea_boots', 'acc_boots_buckle', 'e6_acc_victorian_kitten_boots',
              'e6_acc_knight_riding_boots', 'e6_acc_goth_platform', 'e6_acc_fur_winter_boots',
            ]),
            leaf('acc_shoes_thighhighs', '过膝袜、吊袜带、黑丝与腿环', [
              'acc_garter_thighhighs', 'acc_leg_garter', 'm_acc_socks_striped',
              'e6_acc_sheer_black_thigh', 'e6_acc_white_lace_thigh', 'e6_acc_asym_socks',
            ]),
            leaf('acc_shoes_tights_socks', '连裤丝袜、网格袜、堆堆袜与中筒袜', [
              'acc_fishnet', 'acc_ribbon_socks', 'acc_stirrup_tights',
              'e6_acc_nude_shimmer_tights', 'e6_acc_argyle_kneesocks',
            ]),
          ],
        },
        {
          id: 'acc_hats',
          title: '帽子、发箍与头纱发饰',
          desc: '魔女礼帽草帽 / 贝雷报童软帽 / 发箍蝴蝶结 / 发簪头纱',
          children: [
            leaf('acc_hats_brim', '魔女帽、礼帽、草帽与三角海盗帽', [
              'acc_witch_hat', 'acc_veil_mini', 'acc_top_hat_mini', 'acc_tricorn_hat',
              'acc_straw_hat', 'e6_acc_plumed_fedora', 'e6_acc_fascinator', 'e6_acc_lace_sunhat',
            ]),
            leaf('acc_hats_soft', '贝雷帽、报童帽、厨师帽、侦探帽与护目镜', [
              'acc_beret', 'acc_goggles_head', 'acc_chef_toque', 'acc_bonnet',
              'acc_plague_mask_side', 'e6_acc_bard_cap', 'e6_acc_newsboy_cap', 'e6_acc_deerstalker',
            ]),
            leaf('acc_hats_band', '女仆发箍、丝绒发带、花环与蝴蝶结发夹', [
              'acc_maid_headdress', 'acc_hair_ribbon_long', 'acc_flower_crown', 'm_acc_headband_velvet',
              'm_acc_hair_clips_pair', 'e6_acc_goth_rose_headband', 'e6_acc_back_velvet_bow',
            ]),
            leaf('acc_hats_pin_veil', '步摇发簪、发梳、额饰王冠与蕾丝头纱', [
              'acc_hairpin_moon', 'acc_hair_comb', 'acc_crown_circlet', 'e6_acc_lace_short_veil',
              'e6_acc_mini_tiara', 'e6_acc_buyao_hairpin', 'e6_acc_star_hair_chain',
            ]),
          ],
        },
        {
          id: 'acc_hands',
          title: '歌剧手套、护臂与指环',
          desc: '歌剧蕾丝手套 / 护臂臂铠绷带 / 指环手镯腕饰',
          children: [
            leaf('acc_hands_gloves', '歌剧长手套、蕾丝半指与礼仪刺绣手套', [
              'acc_opera_gloves', 'acc_lace_gloves_short', 'acc_gloves_white',
              'e6_acc_fingerless_lace', 'e6_acc_embroidered_short_gloves', 'e6_acc_detached_lace_cuffs',
            ]),
            leaf('acc_hands_armor', '护臂臂铠、露指皮手套与缠绕绷带', [
              'acc_bracer', 'acc_fingerless_gloves', 'acc_bandages',
              'acc_leather_gauntlet', 'e6_acc_knight_gauntlet_leather', 'e6_acc_rune_wrist_cord',
            ]),
            leaf('acc_hands_jewelry', '复古指环、爪戒、手镯手链与腕带', [
              'acc_rings_multi', 'm_acc_ring_signet', 'm_acc_ribbon_wrist', 'e6_acc_armor_claw_rings',
              'e6_acc_engraved_bangle', 'e6_acc_crystal_bracelets', 'e6_acc_brass_watch_bracelet', 'e6_acc_armlet_ribbon',
            ]),
          ],
        },
        {
          id: 'acc_neck_face',
          title: '颈环、耳饰、领巾与眼镜',
          desc: '颈环项链 / 围巾胸针 / 耳饰耳骨夹 / 眼镜与面具',
          children: [
            leaf('acc_nf_neck', '颈环、锁骨链、珍珠叠戴与吊坠', [
              'acc_choker', 'acc_pendant_vial', 'acc_ribbon_choker', 'm_acc_necklace_locket',
              'e6_acc_gem_lace_choker', 'e6_acc_layered_pearls', 'e6_acc_star_clavicle_chain', 'e6_acc_silver_crest_pendant',
            ]),
            leaf('acc_nf_scarf_pin', '围巾领巾、丝巾、宝石胸针与斗篷扣', [
              'acc_scarf_cozy', 'acc_brooch_cameo', 'acc_scarf_bandana', 'acc_cloak_clasp',
              'acc_cape_brooch_gem', 'acc_scarf_silk', 'm_acc_cloak_pin_feather',
            ]),
            leaf('acc_nf_ears', '垂坠耳饰、单边耳坠、耳骨夹与叠戴耳钉', [
              'acc_earrings_drop', 'acc_ear_cuff', 'm_acc_earring_single',
              'e6_acc_pearl_drop_earrings', 'e6_acc_multi_ear_piercings',
            ]),
            leaf('acc_nf_glasses_mask', '单边眼镜、金丝无框眼镜、墨镜与面具', [
              'acc_monocle', 'acc_glasses_half', 'acc_glasses_chain', 'e6_acc_gold_round_glasses',
              'e6_acc_rimless_glasses', 'e6_acc_tinted_cat_glasses', 'e6_acc_venetian_mask', 'e6_acc_lace_blindfold',
            ]),
          ],
        },
        {
          id: 'acc_props',
          title: '提灯、怀表、腰包与随身挂饰',
          desc: '手持道具与使魔 / 怀表罗盘法典 / 书包腰包挂饰',
          children: [
            leaf('acc_props_hand', '提灯、折扇、蕾丝阳伞、水晶球与使魔', [
              'acc_lantern_prop', 'acc_folding_fan', 'm_acc_pocket_handkerchief', 'e6_acc_lace_parasol',
              'e6_acc_crystal_orb', 'e6_acc_tarot_deck', 'e6_acc_silver_hipflask', 'e6_acc_shoulder_familiar',
            ]),
            leaf('acc_props_tool', '怀表、指南针、望远镜、卷轴与法典', [
              'acc_pocket_watch', 'acc_compass', 'acc_scrolls', 'm_acc_book_chain',
              'e6_acc_brass_spyglass', 'e6_acc_quill_ink_pouch', 'e6_acc_jeweled_grimoire',
            ]),
            leaf('acc_props_bag_waist', '皮革书包、医生包、药瓶腰包与钥匙腰链', [
              'acc_belt_pouches', 'acc_messenger_bag', 'acc_key_ring', 'acc_rosary_chain',
              'acc_dagger_sheath', 'm_acc_waist_herb_pouch', 'e6_acc_potion_bandolier', 'e6_acc_doctor_bag',
            ]),
          ],
        },
      ],
    },
    {
      id: 'material',
      icon: '🎨',
      title: '材质与穿搭配色',
      desc: '布料质感 / 纹样金属 / 高级三色穿搭',
      children: [
        {
          id: 'mat_fabric',
          title: '布料材质（丝绒/亚麻/皮革/蕾丝）',
          desc: '丝绒缎面 / 蕾丝薄纱 / 毛呢绒毛 / 皮革帆布牛仔',
          children: [
            leaf('mat_fab_silk', '丝绒、丝绸缎面、织金锦缎与星空布', [
              'mat_velvet', 'mat_silk', 'e6_mat_gold_brocade',
              'e6_mat_liquid_acetate', 'e6_mat_frosted_pvc', 'e6_mat_starry_lurex',
            ]),
            leaf('mat_fab_sheer', '蕾丝、雪纺、欧根纱与轻透薄纱', [
              'mat_lace', 'mat_organza', 'e6_mat_silk_chiffon', 'e6_mat_fine_tulle_mesh', 'e6_mat_gossamer_voile',
            ]),
            leaf('mat_fab_wool', '棉麻、粗花呢、羊绒毛呢、灯芯绒与羊羔绒', [
              'mat_linen', 'mat_wool_tweed', 'e6_mat_cashmere_wool', 'e6_mat_corduroy', 'e6_mat_shearling_fur',
            ]),
            leaf('mat_fab_leather', '做旧皮革、压花皮、漆皮、麂皮与帆布牛仔', [
              'mat_leather', 'mat_embossed_leather', 'e6_mat_washed_denim',
              'e6_mat_patent_leather', 'e6_mat_heavy_canvas', 'e6_mat_matte_suede',
            ]),
          ],
        },
        {
          id: 'mat_pattern',
          title: '纹样工艺与做旧金属',
          desc: '格纹条纹碎花 / 提花刺绣钉珠 / 金属錾刻与战损',
          children: [
            leaf('mat_pat_print', '格纹、千鸟格、条纹、碎花与玫瑰窗波纹', [
              'mat_tartan', 'mat_striped_fabric', 'e6_mat_houndstooth', 'e6_mat_vintage_ditsy',
              'e6_mat_harlequin_diamond', 'e6_mat_stained_glass_motif', 'e6_mat_black_tide_wave',
            ]),
            leaf('mat_pat_emb', '提花暗纹、金线星月刺绣、蕾丝钉珠与毛边', [
              'mat_jacquard', 'mat_gold_embroidery', 'mat_fur_trim', 'e6_mat_rococo_damask',
              'e6_mat_star_moon_emb', 'e6_mat_eastern_crane_cloud', 'e6_mat_gilded_lace',
              'e6_mat_pearl_beading', 'e6_mat_thorn_rose_emb',
            ]),
            leaf('mat_pat_metal', '黄铜黑银、盔甲錾刻、裂纹战损与火漆徽记', [
              'mat_brass', 'mat_weathered', 'mat_tarnished_silver',
              'e6_mat_chased_armor', 'e6_mat_crackle_leather', 'e6_mat_wax_seal_emblem',
            ]),
          ],
        },
        {
          id: 'mat_combos',
          title: '推荐穿搭配色方案',
          desc: '暗黑高对比 / 复古暖棕酒红 / 清冷浅色莫兰迪',
          children: [
            leaf('mat_com_dark', '暗黑曜石、午夜蓝、深紫与绯红高对比', [
              'oc_obsidian', 'oc_indigo_silver', 'oc_plum_lavender', 'oc_navy_brass',
              'oc_teal_copper', 'e6_mat_c_charcoal_plum', 'e6_mat_c_peacock_gold', 'e6_mat_c_crow_crimson',
            ]),
            leaf('mat_com_warm', '酒红奶油、森林墨绿、栗棕与落日焦糖', [
              'oc_burgundy_cream', 'oc_forest_tan', 'oc_charcoal_rust', 'oc_cream_chestnut',
              'e6_mat_c_forest_burgundy', 'e6_mat_c_sunset_cream', 'e6_mat_c_autumn_olive', 'e6_mat_c_cocoa_caramel',
            ]),
            leaf('mat_com_light', '象牙香槟、雾蓝月白、莫兰迪与烟粉玫瑰金', [
              'oc_ivory_gold', 'e6_mat_c_ivory_mistblue', 'e6_mat_c_morandi_lavender',
              'e6_mat_c_dusty_rose_gray', 'e6_mat_c_moon_celadon', 'e6_mat_c_cerulean_rosegold',
            ]),
          ],
        },
      ],
    },
    {
      id: 'face',
      icon: '👀',
      title: '五官与表情',
      desc: '眼眸瞳色 / 情绪表情 / 泪痣与妆容',
      children: [
        {
          id: 'face_eyes',
          title: '眼眸与瞳色',
          desc: '眼型特效瞳孔 / 瞳色大全',
          children: [
            {
              id: 'face_eyes_shape',
              title: '眼型与特效瞳孔',
              desc: '基础眼型 / 奇幻特效瞳孔 / 眼神质感',
              children: [
                leaf('face_es_basic', '基础眼型（下垂/上挑/桃花/杏仁/丹凤/三白）', [
                  'face_tareme', 'face_tsurime', 'face_half_closed', 'e7_face_peach_eyes',
                  'e7_face_almond_eyes', 'e7_face_phoenix_eyes', 'e7_face_sanpaku_eyes',
                ]),
                leaf('face_es_pupil', '奇幻特效瞳孔（竖瞳/星芒/心形/十字/齿轮/重瞳）', [
                  'face_slit_pupils', 'face_star_pupils', 'face_ringed_eyes', 'e7_face_double_pupils',
                  'e7_face_heart_pupils', 'e7_face_cross_pupils', 'e7_face_clockwork_pupils',
                ]),
                leaf('face_es_vibe', '眼神质感（星光大眼/死鱼眼/发光/泪光/笑眼/烟熏）', [
                  'face_sparkling_eyes', 'face_empty_eyes', 'face_glowing_eyes',
                  'e7_face_teary_shimmer', 'e7_face_crescent_smile_eyes', 'e7_face_smoky_lower_lash',
                ]),
              ],
            },
            {
              id: 'face_eyes_color',
              title: '瞳色大全',
              desc: '经典单色瞳 / 异色瞳与渐变特殊瞳',
              children: [
                leaf('face_ec_classic', '经典单色瞳（金/蓝/红/绿/紫/银/棕/粉）', [
                  'face_golden_eyes', 'face_aqua_eyes', 'face_crimson_eyes', 'face_emerald_eyes',
                  'face_violet_eyes', 'face_silver_eyes', 'face_honey_eyes', 'face_pink_eyes', 'e7_face_c_jade_green',
                ]),
                leaf('face_ec_special', '异色瞳、渐变宝石瞳、血月与黑巩膜', [
                  'face_heterochromia', 'face_hetero_gold_cyan', 'e7_face_c_gem_gradient',
                  'e7_face_c_black_sclera', 'e7_face_c_solar_gold', 'e7_face_c_amethyst_ice', 'e7_face_c_blood_moon',
                ]),
              ],
            },
          ],
        },
        {
          id: 'face_mood',
          title: '情绪与差分表情',
          desc: '温柔俏皮微笑 / 高冷阴郁战斗',
          children: [
            {
              id: 'face_mood_warm',
              title: '开心、温柔、俏皮与害羞表情',
              desc: '温柔浅笑 / 灿烂俏皮 / 害羞微醺嘟嘴',
              children: [
                leaf('face_mw_smile', '温柔浅笑、闭眼笑、释怀与幸福品尝', [
                  'face_gentle_smile', 'face_serene', 'm_expr_soft_brows', 'm_expr_gentle_wink',
                  'e7_face_relieved_smile', 'e7_face_enigmatic_smile', 'e7_face_blissful_tasting',
                ]),
                leaf('face_mw_playful', '灿烂大笑、眨眼、吐舌、好奇与得意', [
                  'face_wink', 'face_confident_laugh', 'face_mischievous_tongue', 'face_curious',
                  'face_smug', 'e7_face_beaming_grin', 'e7_face_sparkling_awe',
                ]),
                leaf('face_mw_shy', '害羞捂脸、微醺、嘟嘴闹别扭与呆萌吃惊', [
                  'face_blush_shy', 'face_pout', 'e7_face_shy_peek', 'e7_face_dazed_cute',
                  'e7_face_gasp_hands', 'e7_face_sulking_pout', 'e7_face_tipsy_blush',
                ]),
              ],
            },
            {
              id: 'face_mood_cool',
              title: '坏笑、高冷、忧郁与战斗表情',
              desc: '面瘫沉静疲惫 / 坏笑傲娇狂气 / 忧郁含泪怒喝',
              children: [
                leaf('face_mc_stoic', '面瘫沉静、高冷睨视、专注深思与困倦疲惫', [
                  'face_stoic', 'face_tired', 'face_cold_glare', 'face_focused',
                  'face_sleepy', 'e7_face_jaded_aloof', 'e7_face_deep_thought', 'e7_face_serene_closed',
                ]),
                leaf('face_mc_smirk', '狡黠坏笑、冷笑、狂气反派、傲娇与果决警惕', [
                  'face_smirk', 'face_determined', 'e7_face_tsundere_glare',
                  'e7_face_mocking_sneer', 'e7_face_unhinged_grin', 'e7_face_vigilant_glare',
                ]),
                leaf('face_mc_sad_fight', '忧郁含泪、委屈苦笑、担忧、惊愕与战斗怒喝', [
                  'face_surprised', 'face_melancholy', 'face_teary', 'face_nervous',
                  'face_fierce', 'e7_face_about_to_cry', 'e7_face_defiant_tears', 'e7_face_worried_frown',
                ]),
              ],
            },
          ],
        },
        {
          id: 'face_marks',
          title: '泪痣、雀斑、伤疤与妆容',
          desc: '泪痣伤疤眉形 / 眼妆睫毛 / 唇妆腮红 / 花钿符文',
          children: [
            leaf('face_mk_feature', '泪痣、美人痣、雀斑、伤疤、眼罩与眉形', [
              'face_tear_mole', 'face_freckles', 'face_scar', 'face_glasses_round', 'face_eyepatch',
              'face_bandaid_nose', 'face_beauty_mark_lip', 'e7_face_sword_brows', 'e7_face_notched_eyebrow',
            ]),
            leaf('face_mk_eyes_lash', '眼线眼影、卧蚕与精致上下睫毛', [
              'face_long_lashes', 'face_eye_makeup', 'e7_face_aegyo_sal',
              'e7_face_cateye_liner', 'e7_face_defined_lower_lashes',
            ]),
            leaf('face_mk_lip_blush', '浆果暗黑果冻唇色与害羞腮红', [
              'face_lip_tint', 'face_blush_ear', 'e7_face_igari_blush',
              'e7_face_goth_dark_lips', 'e7_face_glossy_jelly_lips', 'e7_face_rosy_nose',
            ]),
            leaf('face_mk_mystic', '眉心花钿、魔法符文刺青与星尘泪妆', [
              'face_rune_tattoo', 'e7_face_forehead_huadian', 'e7_face_glowing_cheek_sigils',
              'e7_face_neck_rune_tattoo', 'e7_face_star_tear_glitter',
            ]),
          ],
        },
      ],
    },
    {
      id: 'body',
      icon: '🧝',
      title: '人物体态与异族',
      desc: '职业气质 / 体型肤色 / 兽耳角翼异族',
      children: [
        {
          id: 'body_roles',
          title: '奇幻职业与身份气质',
          desc: '餐馆市井日常 / 贵族冒险神秘',
          children: [
            {
              id: 'body_roles_tavern',
              title: '餐馆、市井与生活职业',
              desc: '餐馆掌柜厨师执事 / 炼金学者机械师花艺',
              children: [
                leaf('body_rt_dining', '餐馆掌柜、厨师、执事、调酒师与行商', [
                  'role_innkeeper', 'role_head_chef', 'role_butler', 'role_merchant', 'role_gourmet',
                  'role_apprentice', 'role_doll_maid', 'e7_body_role_jolly_owner', 'e7_body_role_mixologist',
                ]),
                leaf('body_rt_town', '炼金草药、学者诗人、机械师、花艺与信使', [
                  'role_alchemist', 'role_bard', 'role_scholar', 'e7_body_role_florist',
                  'e7_body_role_clocksmith', 'e7_body_role_healer', 'e7_body_role_courier', 'e7_body_role_appraiser',
                ]),
              ],
            },
            {
              id: 'body_roles_epic',
              title: '贵族、冒险、奇幻与神秘身份',
              desc: '贵族骑士刺客海盗 / 女巫祭司血族人鱼',
              children: [
                leaf('body_re_martial', '贵族王室、猎人骑士、刺客海盗与东方剑仙', [
                  'role_hunter', 'role_noble_lady', 'role_knight', 'role_assassin', 'role_sea_captain',
                  'e7_body_role_exiled_prince', 'e7_body_role_ringmaster', 'e7_body_role_corsair_lady', 'e7_body_role_immortal_blade',
                ]),
                leaf('body_re_mystic', '女巫、牧师祭司、魔导师、血族人鱼与幽灵', [
                  'role_witch', 'role_cleric', 'role_fortune_teller', 'role_vampire_lord', 'role_forest_spirit',
                  'e7_body_role_siren_diva', 'e7_body_role_moon_priestess', 'e7_body_role_archmage', 'e7_body_role_ghost_countess',
                ]),
              ],
            },
          ],
        },
        {
          id: 'body_build',
          title: '肤色、体型与头身比',
          desc: '肤色色阶 / 体型头身比 / 年龄气质与仪态',
          children: [
            leaf('body_b_skin', '肤色色阶与皮肤印记（瓷白/小麦/古铜/乌木/异色）', [
              'race_pale_skin', 'race_tanned_skin', 'race_unusual_skin', 'race_freckled_tan',
              'race_vitiligo', 'e7_body_bronze_skin', 'e7_body_ebony_skin', 'e7_body_ghostly_ash_skin',
            ]),
            leaf('body_b_shape', '体型与头身比（纤细/娇小/健美/壮硕/九头身/圆润）', [
              'race_slender', 'race_petite', 'race_athletic', 'race_muscular', 'race_tall_mature',
              'race_plump_cozy', 'e7_body_petite_ratio', 'e7_body_model_ratio', 'e7_body_toned_athletic', 'e7_body_soft_chubby_cute',
            ]),
            leaf('body_b_vibe', '年龄气质、体态仪态与锁骨手型', [
              'race_elder', 'race_long_neck', 'race_youth_boy', 'race_rugged_man', 'e7_body_fragile_beauty',
              'e7_body_ballet_posture', 'e7_body_languid_slouch', 'e7_body_broad_reliable', 'e7_body_artistic_hands',
            ]),
          ],
        },
        {
          id: 'body_races',
          title: '异族与非人特征',
          desc: '兽耳兽尾与翼族 / 精灵角族血族与人偶星灵',
          children: [
            {
              id: 'body_races_beast',
              title: '兽耳兽尾与翼族特征',
              desc: '毛绒兽耳尾 / 羽翼蝠翼蝶翼 / 鳞片鱼鳍与龙尾',
              children: [
                leaf('body_rb_mammal', '毛绒兽耳与兽尾（猫/狐/狼/兔/犬/鹿/松鼠/豹）', [
                  'race_cat_ears', 'race_fox_ears', 'race_bunny_ears', 'race_wolf_ears', 'e7_body_floppy_dog_ears',
                  'e7_body_fawn_ears', 'e7_body_squirrel_tail', 'e7_body_leopard_ears', 'e7_body_nekomata_tails',
                ]),
                leaf('body_rb_wings', '天使羽翼、蝠翼、蝶翼、鸦羽与光翼', [
                  'race_angel_wings', 'race_demon_wings', 'race_feathered_ears',
                  'e7_body_butterfly_wings', 'e7_body_raven_wings', 'e7_body_light_wings',
                ]),
                leaf('body_rb_scale_tail', '鳞片、鱼鳍耳、蛇族、龙尾与恶魔尾', [
                  'race_scales', 'race_mermaid_ears', 'race_tail_demon', 'race_snake_eyes', 'e7_body_dragon_tail',
                ]),
              ],
            },
            {
              id: 'body_races_mystic',
              title: '精灵、角族、血族与神秘非人',
              desc: '恶魔龙鹿角 / 精灵血族人鱼 / 幽灵星灵 / 义肢发条人偶',
              children: [
                leaf('body_rm_horns', '恶魔角、龙角、鹿角、羊角与水晶单角', [
                  'race_demon_horns', 'race_dragon_horns', 'race_deer_antlers', 'race_goat_horns',
                  'race_crystal_horns', 'e7_body_broken_horn', 'e7_body_oryx_horns',
                ]),
                leaf('body_rm_elf_vamp', '精灵尖耳、暗精灵、血族尖牙、人鱼尾与光环', [
                  'race_elf_ears', 'race_fangs', 'race_halo', 'race_elf_dark',
                  'race_vampire', 'e7_body_droopy_darkelf_ears', 'e7_body_mermaid_tail',
                ]),
                leaf('body_rm_arcane', '幽灵、星灵、史莱姆、植物异族与神圣多翼', [
                  'race_ghostly', 'race_multi_eyes', 'race_slime_girl',
                  'e7_body_vine_body', 'e7_body_nebula_skin', 'e7_body_seraph_wings',
                ]),
                leaf('body_rm_construct', '炼金义肢、球形人偶关节、发条与晶核', [
                  'race_prosthetic', 'race_doll_joints', 'e7_body_chest_crystal', 'e7_body_windup_key',
                ]),
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'action',
      icon: '🤸',
      title: '动作与手势',
      desc: '餐馆互动 / 日常站姿 / 优雅礼仪 / 战斗施法',
      children: [
        {
          id: 'act_tavern',
          title: '餐馆经营与美食互动',
          desc: '托盘上菜迎客 / 后厨烹煮调酒 / 记账采购与吧台',
          children: [
            leaf('act_tav_serve', '托盘上菜、递菜单、迎客引座与推餐车', [
              'act_tray', 'act_waving', 'act_holding_cup', 'act_holding_menu', 'act_pouring_tea',
              'act_beckoning', 'm_pose_hold_plate', 'e8_act_plate_bread', 'e8_act_pull_chair', 'e8_act_push_teacart',
            ]),
            leaf('act_tav_cook', '后厨掌勺、颠勺、调酒冲咖啡、试味与撒香料', [
              'act_cooking', 'act_sniffing_aroma', 'act_sharpening_knife', 'e8_act_polish_glass',
              'e8_act_shake_cocktail', 'e8_act_pour_coffee', 'e8_act_sprinkle_spice', 'e8_act_toss_skillet', 'e8_act_taste_soup',
            ]),
            leaf('act_tav_prep', '记账写黑板、采蔬果、系围裙与吧台小憩', [
              'act_adjust_apron', 'act_writing_notes', 'act_holding_basket', 'act_kneeling_inspect', 'act_carrying_sack',
              'act_examining_coin', 'act_resting_broom', 'm_pose_sit_stool', 'm_act_resting_cheek', 'e8_act_write_chalkboard',
            ]),
          ],
        },
        {
          id: 'act_daily',
          title: '日常自然站姿与小动作',
          desc: '自然站姿托腮 / 漫步倚靠窗台 / 推眼镜整衣小动作',
          children: [
            leaf('act_day_stand', '自然站姿、抱胸叉腰、背手与托腮', [
              'act_arms_crossed', 'act_hand_on_hip', 'act_chin_rest', 'act_hands_behind_back',
              'm_pose_stand_relaxed', 'm_pose_finger_chin', 'e8_act_embrace_breeze',
            ]),
            leaf('act_day_move_sit', '迎面漫步、插兜、回头招手、倚靠与窗台坐姿', [
              'act_leaning_wall', 'm_pose_walk_toward', 'e8_act_hands_in_pockets', 'e8_act_stretching_arms',
              'e8_act_window_hug_knees', 'e8_act_carry_suitcase', 'e8_act_chair_reading', 'e8_act_walk_wave_back',
            ]),
            leaf('act_day_gesture', '推眼镜、压帽檐、整袖口围巾、挠头与搓手', [
              'act_adjust_glasses', 'act_tipping_hat', 'm_pose_adjust_cuff',
              'e8_act_rub_nape', 'e8_act_warm_hands', 'e8_act_adjust_scarf',
            ]),
          ],
        },
        {
          id: 'act_grace',
          title: '优雅礼仪、折扇与书茶互动',
          desc: '提裙执事骑士礼 / 折扇品茶捻花 / 捧书洋伞乐器撸猫',
          children: [
            leaf('act_gr_etiquette', '提裙礼、执事骑士礼、优雅站坐与回眸祈祷', [
              'act_curtsy', 'act_seated_elegant', 'act_bowing_butler', 'm_pose_look_shoulder', 'm_pose_prayer',
              'e8_act_throne_cheek_rest', 'e8_act_twirl_skirt', 'e8_act_knight_kneel', 'e8_act_clasped_lady_stand',
            ]),
            leaf('act_gr_fan_tea', '折扇、品茶、嘘手势与捻花拨发', [
              'act_finger_to_lips', 'act_touching_hair', 'act_holding_flower',
              'e8_act_fan_half_face', 'e8_act_sip_black_tea', 'e8_act_tap_chin_fan',
            ]),
            leaf('act_gr_book_music', '捧书、洋伞、鲁特琴、怀表与撸猫', [
              'act_reading_book', 'act_holding_umbrella', 'act_playing_lute',
              'e8_act_pet_black_cat', 'e8_act_check_pocket_watch',
            ]),
          ],
        },
        {
          id: 'act_combat',
          title: '持武器、施法与动态转身',
          desc: '剑刃弓枪长鞭 / 魔杖施法圣盾与提灯',
          children: [
            leaf('act_cb_weapon', '持剑拔刃、巨剑短刃、弓箭火枪与长鞭', [
              'act_holding_sword', 'act_drawing_bow', 'm_pose_hold_dagger', 'e8_act_unsheathe_blade',
              'e8_act_twohand_greatsword', 'e8_act_dual_daggers_guard', 'e8_act_superhero_land',
              'e8_act_whip_chain_arc', 'e8_act_aim_flintlock',
            ]),
            leaf('act_cb_magic', '魔杖施法、掌心光波、圣盾、悬浮卡牌与提灯', [
              'act_holding_staff', 'act_casting_spell', 'act_dynamic_turn', 'act_holding_potion',
              'act_holding_lantern_up', 'act_arms_open_magic', 'e8_act_palm_magic_blast',
              'e8_act_midair_cast', 'e8_act_prayer_shield',
            ]),
          ],
        },
      ],
    },
    {
      id: 'comp',
      icon: '📐',
      title: '构图与景别',
      desc: '特写到全身 / 拍摄视角 / 构图法与三视图',
      children: [
        {
          id: 'comp_shot',
          title: '景别裁切与主体',
          desc: '局部特写半身 / 牛仔全身远景 / 单双人与卡牌破框',
          children: [
            leaf('comp_sh_close', '眼唇特写、手足局部、胸像与半身像', [
              'comp_closeup', 'comp_portrait', 'comp_upper_body', 'comp_hand_focus',
              'comp_bust', 'comp_feet_focus', 'm_comp_close_eyes', 'e8_comp_extreme_lip_eye',
            ]),
            leaf('comp_sh_full', '七分牛仔、八分膝上、全身与大远景', [
              'comp_cowboy_shot', 'comp_full_body', 'comp_wide_shot', 'comp_chibi_full',
              'comp_knee_up', 'e8_comp_env_upper', 'e8_comp_seated_full',
            ]),
            leaf('comp_sh_subject', '单双人主体、宠物使魔、背影与卡牌破框', [
              'comp_solo', 'comp_solo_boy', 'comp_2chars',
              'e8_comp_char_familiar', 'e8_comp_lonely_back_wide', 'e8_comp_card_popout',
            ]),
          ],
        },
        {
          id: 'comp_angle',
          title: '拍摄视角',
          desc: '俯拍仰拍高低机位 / 正侧背回眸 / 鱼眼倒影创意',
          children: [
            leaf('comp_an_vertical', '俯拍、鸟瞰、床榻顶拍与低机位仰拍', [
              'comp_from_above', 'comp_from_below', 'comp_eyes_level', 'comp_birds_eye',
              'comp_worms_eye', 'e8_comp_lying_topdown', 'e8_comp_ground_shoes_up',
            ]),
            leaf('comp_an_pose', '正面直视、侧脸、四分之三、背面与回眸歪头', [
              'comp_from_side', 'comp_from_behind', 'comp_looking_back', 'comp_facing_viewer',
              'comp_looking_away', 'comp_three_quarter', 'comp_profile', 'comp_head_tilt', 'm_comp_back_three_quarter',
            ]),
            leaf('comp_an_creative', '荷兰倾斜、过肩、鱼眼、窥视、倒影与跟拍', [
              'comp_dutch_angle', 'comp_over_shoulder', 'e8_comp_fisheye_fun', 'e8_comp_peeking_frame',
              'e8_comp_mirror_dual', 'e8_comp_water_reflection', 'e8_comp_running_tracking',
            ]),
          ],
        },
        {
          id: 'comp_layout',
          title: '构图法、三视图与设定表',
          desc: '经典构图线 / 画框景深留白 / 三视图与设定表',
          children: [
            leaf('comp_la_classic', '三分法、居中、对角线、黄金螺旋与三角曲线', [
              'comp_rule_of_thirds', 'comp_centered', 'comp_dynamic_angle', 'comp_diagonal',
              'e8_comp_golden_spiral', 'e8_comp_s_curve', 'e8_comp_triangle_stable',
            ]),
            leaf('comp_la_frame', '画框暗角、浅景深、吧台前景、塔罗徽章与留白', [
              'comp_vignette', 'comp_depth_field', 'comp_framing_window', 'm_comp_frame_bust_card',
              'm_comp_low_horizon', 'm_comp_group_counter', 'e8_comp_tarot_medallion', 'e8_comp_eastern_negspace',
            ]),
            leaf('comp_la_sheet', '三视图、双视图、表情差分与服装拆解设定表', [
              'comp_three_views', 'comp_expr_sheet', 'e8_comp_outfit_breakdown', 'e8_comp_front_back_sheet',
            ]),
          ],
        },
      ],
    },
    {
      id: 'light_style',
      icon: '💡',
      title: '光影与画风控制',
      desc: '打光方向 / 氛围光效 / 上色与压色专控',
      children: [
        {
          id: 'ls_dir',
          title: '光向与轮廓光效',
          desc: '主光方向与面部打光 / 逆光轮廓与特殊投影',
          children: [
            leaf('ls_dir_key', '主光方向与面部打光（左上/伦勃朗/蝴蝶/分割/柔光）', [
              'light_upper_left', 'light_rembrandt', 'light_studio_soft', 'light_chiaroscuro',
              'light_underlight_mystery', 'light_window_side', 'e8_ls_butterfly_light',
              'e8_ls_split_light', 'e8_ls_overcast_soft',
            ]),
            leaf('ls_dir_rim_fx', '逆光轮廓、双夹光、体积光、百叶窗与水波光影', [
              'light_rim', 'light_tyndall', 'light_backlight_haze', 'light_top_halo', 'light_starlight',
              'm_light_moon_rim', 'e8_ls_full_silhouette', 'e8_ls_dual_rim', 'e8_ls_venetian_blinds', 'e8_ls_water_caustics',
            ]),
          ],
        },
        {
          id: 'ls_mood',
          title: '烛光、月光与色彩氛围光',
          desc: '烛火落日雨夜暖光 / 月光星空极光魔法冷光',
          children: [
            leaf('ls_mood_warm', '烛火壁炉、篝火、落日余晖、林间与雨夜暖光', [
              'light_warm_cool', 'light_candle', 'light_dappled', 'light_firelight_hearth',
              'e8_ls_misty_dawn', 'e8_ls_campfire_sparks', 'e8_ls_rainy_lanterns', 'e8_ls_golden_hour',
            ]),
            leaf('ls_mood_cool', '月光星空、深海极光、彩窗、霓虹与魔法鬼火', [
              'light_moonlight', 'light_magic_glow', 'light_neon_dual', 'light_stained_color',
              'e8_ls_abyssal_bio', 'e8_ls_starry_milkyway', 'e8_ls_aurora_curtain',
              'e8_ls_will_o_wisp', 'e8_ls_snowy_highkey',
            ]),
          ],
        },
        {
          id: 'ls_render',
          title: '上色技法与线稿质感',
          desc: '赛璐璐与厚涂 / 线稿水彩水墨 / 胶片哑光与细节',
          children: [
            leaf('ls_ren_paint', '赛璐璐、伪厚涂、油画刮刀、玻璃厚涂与扁平矢量', [
              'sty_cel', 'sty_semi_impasto', 'sty_painterly', 'sty_soft_cel_pastel',
              'e8_ls_glass_impasto', 'e8_ls_palette_knife', 'e8_ls_flat_vector',
            ]),
            leaf('ls_ren_line', '精致线稿、彩线稿、钢笔淡彩、水彩水墨与彩铅素描', [
              'sty_crisp_lineart', 'sty_watercolor', 'sty_ink_wash_accent', 'sty_dramatic_ink',
              'sty_pixel_clean_outline', 'm_sty_storybook_ink', 'e8_ls_charcoal_sketch',
              'e8_ls_ink_wash', 'e8_ls_colored_pencil',
            ]),
            leaf('ls_ren_texture', '胶片颗粒、哑光柔雾、锐利眼部与衣褶垂坠', [
              'sty_retro_grain', 'm_sty_crisp_eyes', 'm_sty_fabric_folds', 'm_sty_no_gloss_matte',
            ]),
          ],
        },
        {
          id: 'ls_project',
          title: '纯色背景、三色法则与项目压色专控',
          desc: '纯色绿幕像素底 / 色调基调与黑潮压色',
          children: [
            leaf('ls_prj_bg', '干净纯色底、绿幕抠图与高密度像素低清友好', [
              'sty_hibit_prep', 'sty_clean_bg', 'sty_rich_silhouette', 'e8_ls_chroma_key_bg', 'e8_ls_lowres_friendly',
            ]),
            leaf('ls_prj_color', '阴暗粉彩色调、黑白灰大块、三色与黑潮压色', [
              'sty_dark_moody', 'sty_pastel_soft', 'sty_palette_harmony',
              'm_sty_clean_cel_shadow', 'e8_ls_three_value_mass', 'e8_ls_endesga_harmony',
            ]),
          ],
        },
      ],
    },
    {
      id: 'neg',
      icon: '🛡️',
      title: '避坑负向词',
      desc: '防多指畸形 / 防崩脸四耳 / 防现代穿帮',
      children: [
        {
          id: 'neg_body',
          title: '解剖与构图避坑',
          desc: '修手修比例 / 防切头分身与穿模',
          children: [
            leaf('neg_bd_anatomy', '手部指节、颈腿与人体比例避坑', [
              'neg_bad_hands', 'neg_bad_anatomy', 'neg_extra_head',
              'e8_neg_twisted_palm', 'e8_neg_giraffe_neck', 'e8_neg_tangled_legs',
            ]),
            leaf('neg_bd_clip', '切头切脚、僵硬分身、衣物融化与道具穿模', [
              'neg_cropped_head', 'neg_stiff_pose', 'neg_duplicate_char',
              'neg_ugly_artifacts', 'e8_neg_melting_cloth', 'e8_neg_floating_seat',
            ]),
          ],
        },
        {
          id: 'neg_face',
          title: '面部与异族避坑',
          desc: '防四耳崩瞳 / 防糊脸歪牙乱发显老',
          children: [
            leaf('neg_fc_eyes_ears', '防兽耳四耳、误异色瞳、斗鸡眼与眼神空洞', [
              'neg_extra_ears', 'neg_heterochromia_acc', 'neg_uncanny_smile',
              'neg_asym_eyes', 'e8_neg_melted_lashes', 'e8_neg_vacant_stare',
            ]),
            leaf('neg_fc_quality', '防脸糊鼻失、歪牙、乱发遮脸与显老皱纹', [
              'neg_blurry_face', 'neg_messy_hair_face', 'e8_neg_missing_nose',
              'e8_neg_crooked_teeth', 'e8_neg_aged_wrinkles',
            ]),
          ],
        },
        {
          id: 'neg_clean',
          title: '画面清洁与防现代穿帮',
          desc: '防乱码水印黑框 / 防3D油光与现代穿帮',
          children: [
            leaf('neg_cl_text_bg', '防乱码水印、假招牌、杂乱背景、白边与黑框', [
              'neg_text_watermark', 'neg_clutter_bg', 'neg_lowres_blur', 'e8_neg_cheap_particles',
              'e8_neg_halo_outline', 'e8_neg_gibberish_signs', 'e8_neg_letterbox_bars',
            ]),
            leaf('neg_cl_style', '防塑料3D、油发过曝、荧光色、网红脸与现代穿帮', [
              'neg_plastic_3d', 'neg_over_complex', 'neg_wrong_clothing', 'neg_over_exposed',
              'neg_flat_boring', 'neg_neon_oversat', 'e8_neg_modern_gadgets', 'e8_neg_greasy_hair',
            ]),
          ],
        },
      ],
    },
    {
      id: 'full_dict',
      icon: '📚',
      title: '3.1 万开源全量词典',
      desc: '按社区热度浏览全部冷门/长尾词（平时也可直接顶部搜）',
      isFullDictEntry: true,
    },
  ];

  function buildTaxonomyIndex(curatedList) {
    const byId = new Map(curatedList.map((x) => [x.id, x]));
    const itemPathMap = new Map();
    const nodeById = new Map();

    function populate(node, ancestorTitles) {
      const pathTitles = node.title ? [...ancestorTitles, node.title] : ancestorTitles;
      if (node.isFullDictEntry) {
        const out = { ...node, pathTitles, items: [], count: 0 };
        nodeById.set(out.id, out);
        return out;
      }
      if (Array.isArray(node.children) && node.children.length > 0) {
        const children = node.children.map((ch) => populate(ch, pathTitles));
        const idSet = new Set();
        for (const ch of children) {
          for (const it of ch.items || []) idSet.add(it.id);
        }
        const out = {
          ...node,
          pathTitles,
          children,
          items: Array.from(idSet).map((id) => byId.get(id)).filter(Boolean),
          count: idSet.size,
        };
        nodeById.set(out.id, out);
        return out;
      }
      const matched = typeof node.match === 'function' ? curatedList.filter(node.match) : [];
      for (const it of matched) {
        if (!itemPathMap.has(it.id)) itemPathMap.set(it.id, pathTitles.join(' › '));
      }
      const out = { ...node, pathTitles, items: matched, count: matched.length };
      nodeById.set(out.id, out);
      return out;
    }

    const roots = TREE.map((root) => populate(root, []));
    return { roots, itemPathMap, nodeById };
  }

  window.CPS_TAXONOMY = { buildTaxonomyIndex };
})();

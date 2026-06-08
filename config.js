        // 游戏状态
        const gameState = {
            player1: {
                x: 150,
                y: 250,
                health: 100,
                maxHealth: 100,
                energy: 100,
                maxEnergy: 100,
                speed: 5,
                direction: 1,
                color: '#ff6b6b',
                isAlive: true,
                lastAttackTime: 0,
                lastHealTime: 0,
                buff: null,
                buffData: {},
                shield: false,
                shieldBrokenTime: 0,
                laserSwordActive: false,
                laserSwordStartTime: 0,
                laserSwordHitPlayers: new Set(),
                totalDamageDealt: 0,
                totalHealed: 0,
                randomBuff: null, // 随机buff类型
                randomBuffEndTime: 0, // 随机buff结束时间
                lastHealFromBuffTime: 0, // 随机buff回血的最后时间
                spearType: 'fire', // 长矛类型：fire 或 poison
                poisonEffects: [], // 毒效列表
                slowEffects: [], // 减速效果列表
                burning: false, // 是否正在被灼烧
                burnStartTime: 0, // 灼烧开始时间（命中后0.2秒）
                burnEndTime: 0, // 灼烧结束时间
                burnDamage: 0, // 灼烧伤害值
                burnLastTickTime: 0, // 上次灼烧伤害时间
                immortal: false, // 标识是否为不死战士
                awakeningBuff: null, // 觉醒buff类型
                awakeningBuffName: '' // 觉醒buff名称
            },
            player2: {
                x: 650,
                y: 250,
                health: 100,
                maxHealth: 100,
                energy: 100,
                maxEnergy: 100,
                speed: 5,
                immortal: false, // 标识是否为不死战士
                direction: -1,
                color: '#4ecdc4',
                isAlive: true,
                lastAttackTime: 0,
                lastHealTime: 0,
                buff: null,
                buffData: {},
                shield: false,
                shieldBrokenTime: 0,
                laserSwordActive: false,
                laserSwordStartTime: 0,
                laserSwordHitPlayers: new Set(),
                totalDamageDealt: 0,
                totalHealed: 0,
                randomBuff: null, // 随机buff类型
                randomBuffEndTime: 0, // 随机buff结束时间
                lastHealFromBuffTime: 0, // 随机buff回血的最后时间
                spearType: 'fire', // 长矛类型：fire 或 poison
                poisonEffects: [], // 毒效列表
                slowEffects: [], // 减速效果列表
                burning: false, // 是否正在被灼烧
                burnStartTime: 0, // 灼烧开始时间（命中后0.2秒）
                burnEndTime: 0, // 灼烧结束时间
                burnDamage: 0, // 灼烧伤害值
                burnLastTickTime: 0, // 上次灼烧伤害时间
                awakeningBuff: null, // 觉醒buff类型
                awakeningBuffName: '' // 觉醒buff名称
            },
            gameActive: false,
            projectiles: [],
            healEffects: [],
            explosionEffects: [], // 爆炸效果数组
            fireBurnEffects: [], // 火焰灼烧效果数组
            poisonZones: [],
            amitabhaCircles: [], // 阿弥陀佛光圈效果列表
            floatingNumbers: [], // 浮动数字显示数组
            ironFistEffects: [], // 铁拳宗师特效数组（拳套弹射+粒子）
            playersList: [], // 用于遍历玩家处理毒效
            thrownBombs: [], // 投掷的炸弹数组
            placedBombs: [], // 放置的定时炸弹数组
            speedParticles: [], // 速度粒子特效数组
            lastSpeedParticleTime1: 0, // 玩家1上次生成速度粒子的时间
            lastSpeedParticleTime2: 0, // 玩家2上次生成速度粒子的时间
            keysPressed: new Set(),
            gameEnded: false,
            buffsSelected: { player1: false, player2: false },
            gameStartTime: null,
            gameDuration: 0,
            gamePauseStartTime: null, // 游戏暂停开始时间（觉醒buff选择期间）
            currentEnergyRecoveryRate: 2,
            frenzyModeActive: false,
            energyPhase: 0 // 0: 0-20s, 1: 20-40s, 2: 40-60s, 3: 60-90s, 4: 90-120s(狂暴模式)
        };

        // 游戏模式配置
        let GAME_MODE = '120'; // '120' 或 '180'

        // 游戏时长配置（动态根据模式调整）
        const GAME_CONFIG_120 = {
            PHASE_1_TIME: 20000,    // 20秒
            PHASE_2_TIME: 40000,    // 40秒
            PHASE_3_TIME: 60000,    // 60秒
            FRENZY_MODE_TIME: 60000, // 60秒（狂暴模式开始）
            RANDOM_BUFF_TIME: 90000, // 90秒（随机buff刷新）
            PHASE_5_TIME: 120000,   // 120秒
            PHASE_6_TIME: 120000,   // 120秒（觉醒buff选择）
            MAX_GAME_TIME: 120000,  // 120秒（游戏结束）
            SHIELD_COOLDOWN: 10000, // 护盾刷新CD：10秒
            SHIELD_FRENZY_COOLDOWN: 5000, // 狂暴模式下护盾刷新CD：5秒
            SHIELD_HEALTH_BONUS: 50, // 护盾刷新时增加生命值
            SHIELD_ENERGY_BONUS: 50, // 护盾刷新时增加能量值
            FRENZY_ENERGY_RECOVERY: 20, // 狂暴模式能量恢复速度（60-90s）
            PHASE_5_ENERGY_RECOVERY: 30, // 90-120s能量回复速度
            MAX_SHIELD: 100,        // 护盾值上限
            // 阶段奖励配置
            PHASE_3_REWARD_INTERVAL: 10000, // 40-60s奖励间隔
            PHASE_3_HEALTH_REWARD: 30,
            PHASE_3_ENERGY_REWARD: 30,
            PHASE_3_SHIELD_REWARD: 30,
            FRENZY_REWARD_INTERVAL: 8000, // 60-90s奖励间隔
            FRENZY_HEALTH_REWARD: 50,
            FRENZY_ENERGY_REWARD: 50,
            FRENZY_SHIELD_REWARD: 30,
            PHASE_5_REWARD_INTERVAL: 6000, // 90-120s奖励间隔
            PHASE_5_HEALTH_REWARD: 50,
            PHASE_5_ENERGY_REWARD: 50,
            PHASE_5_SHIELD_REWARD: 50
        };

        const GAME_CONFIG_180 = {
            PHASE_1_TIME: 20000,    // 20秒
            PHASE_2_TIME: 40000,    // 40秒
            PHASE_3_TIME: 60000,    // 60秒
            FRENZY_MODE_TIME: 60000, // 60秒（狂暴模式开始）
            RANDOM_BUFF_TIME: 90000, // 90秒（随机buff刷新）
            PHASE_5_TIME: 120000,   // 120秒
            PHASE_6_TIME: 120000,   // 120秒（觉醒buff选择）
            MAX_GAME_TIME: 180000,  // 180秒（游戏结束）
            SHIELD_COOLDOWN: 10000, // 护盾刷新CD：10秒
            SHIELD_FRENZY_COOLDOWN: 5000, // 狂暴模式下护盾刷新CD：5秒
            SHIELD_HEALTH_BONUS: 50, // 护盾刷新时增加生命值
            SHIELD_ENERGY_BONUS: 50, // 护盾刷新时增加能量值
            FRENZY_ENERGY_RECOVERY: 20, // 狂暴模式能量恢复速度（60-90s）
            PHASE_5_ENERGY_RECOVERY: 25, // 90-120s能量回复速度
            PHASE_6_ENERGY_RECOVERY: 35, // 120-180s能量回复速度
            MAX_SHIELD: 100,        // 护盾值上限
            // 阶段奖励配置
            PHASE_3_REWARD_INTERVAL: 10000, // 40-60s奖励间隔
            PHASE_3_HEALTH_REWARD: 30,
            PHASE_3_ENERGY_REWARD: 30,
            PHASE_3_SHIELD_REWARD: 30,
            FRENZY_REWARD_INTERVAL: 8000, // 60-90s奖励间隔
            FRENZY_HEALTH_REWARD: 50,
            FRENZY_ENERGY_REWARD: 50,
            FRENZY_SHIELD_REWARD: 30,
            PHASE_5_REWARD_INTERVAL: 7000, // 90-120s奖励间隔
            PHASE_5_HEALTH_REWARD: 50,
            PHASE_5_ENERGY_REWARD: 50,
            PHASE_5_SHIELD_REWARD: 50,
            PHASE_6_REWARD_INTERVAL: 5000, // 120-180s奖励间隔（觉醒后）
            PHASE_6_HEALTH_REWARD: 70,
            PHASE_6_ENERGY_REWARD: 50,
            PHASE_6_SHIELD_REWARD: 70
        };

        const GAME_CONFIG_300 = {
            PHASE_1_TIME: 20000,    // 20秒
            PHASE_2_TIME: 40000,    // 40秒
            PHASE_3_TIME: 60000,    // 60秒
            FRENZY_MODE_TIME: 60000, // 60秒（狂暴模式开始）
            RANDOM_BUFF_TIME: 90000, // 90秒（随机buff刷新）
            PHASE_5_TIME: 120000,   // 120秒
            PHASE_6_TIME: 120000,   // 120秒（觉醒buff选择）
            PHASE_7_TIME: 180000,   // 180秒（最终阶段）
            MAX_GAME_TIME: 300000,  // 300秒（游戏结束）
            SHIELD_COOLDOWN: 10000, // 护盾刷新CD：10秒
            SHIELD_FRENZY_COOLDOWN: 5000, // 狂暴模式下护盾刷新CD：5秒
            SHIELD_HEALTH_BONUS: 50, // 护盾刷新时增加生命值
            SHIELD_ENERGY_BONUS: 50, // 护盾刷新时增加能量值
            FRENZY_ENERGY_RECOVERY: 20, // 狂暴模式能量恢复速度（60-90s）
            PHASE_5_ENERGY_RECOVERY: 25, // 90-120s能量回复速度
            PHASE_6_ENERGY_RECOVERY: 35, // 120-180s能量回复速度
            PHASE_7_ENERGY_RECOVERY: 40, // 180-300s能量回复速度
            MAX_SHIELD: 100,        // 护盾值上限
            // 阶段奖励配置
            PHASE_3_REWARD_INTERVAL: 10000, // 40-60s奖励间隔
            PHASE_3_HEALTH_REWARD: 30,
            PHASE_3_ENERGY_REWARD: 30,
            PHASE_3_SHIELD_REWARD: 30,
            FRENZY_REWARD_INTERVAL: 8000, // 60-90s奖励间隔
            FRENZY_HEALTH_REWARD: 50,
            FRENZY_ENERGY_REWARD: 50,
            FRENZY_SHIELD_REWARD: 30,
            PHASE_5_REWARD_INTERVAL: 7000, // 90-120s奖励间隔
            PHASE_5_HEALTH_REWARD: 50,
            PHASE_5_ENERGY_REWARD: 50,
            PHASE_5_SHIELD_REWARD: 50,
            PHASE_6_REWARD_INTERVAL: 6000, // 120-180s奖励间隔（觉醒后）
            PHASE_6_HEALTH_REWARD: 70,
            PHASE_6_ENERGY_REWARD: 50,
            PHASE_6_SHIELD_REWARD: 70,
            PHASE_7_REWARD_INTERVAL: 5000, // 180-300s奖励间隔
            PHASE_7_HEALTH_REWARD: 70,
            PHASE_7_ENERGY_REWARD: 50,
            PHASE_7_SHIELD_REWARD: 100,
            PHASE_7_DAMAGE_BOOST: 0.3 // 180s后伤害+30%
        };

        // 当前游戏配置（根据模式动态选择）
        let GAME_CONFIG = GAME_CONFIG_120;

        // 觉醒buff选择状态
        let awakeningBuffState = {
            player1Selected: null,
            player2Selected: null,
            modalShown: false
        };

        // 觉醒buff定义
        const AWAKENING_BUFFS = {
            // 机关枪手觉醒buff
            machinegun_infiniteFire: {
                name: '无限火力',
                description: '机关枪手觉醒: 攻击消耗8点能量, 攻击CD减少50%, 子弹速度+30, 伤害+30%, 其余不变',
                apply: function(player) {
                    // 修改攻击消耗为8
                    player.buffData.attackEnergyCost = 8;
                    // 攻击CD减少50%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 1000) * 0.5;
                    // 子弹速度+30（基础速度300，所以是+10%）
                    player.buffData.projectileSpeedMultiplier = ((player.buffData.projectileSpeedMultiplier || 1) * 300 + 30) / 300;
                    // 伤害+30%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 40) * 1.3;
                }
            },
            machinegun_burstRapid: {
                name: '突突突突',
                description: '机关枪手觉醒: 不同时发射4颗子弹, 子弹发射间隔0.12s, 子弹速度+60, 伤害+50%, 攻击CD减少20%, 其余不变',
                apply: function(player) {
                    // 设置为4颗子弹
                    player.buffData.burstCount = 4;
                    // 子弹发射间隔0.12s
                    player.buffData.burstDelay = 120;
                    // 子弹速度+60
                    player.buffData.projectileSpeedMultiplier = ((player.buffData.projectileSpeedMultiplier || 1) * 300 + 60) / 300;
                    // 伤害+50%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 40) * 1.5;
                    // 攻击CD减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 1000) * 0.8;
                }
            },
            machinegun_rocketGunner: {
                name: '火箭弹手',
                description: '机关枪手觉醒: 发射火箭弹, 向前600px后爆炸, 爆炸后向9个方向射出小火箭弹(0°,40°,80°,120°,160°,200°,240°,280°,320°), 大火箭弹200伤害, 小火箭弹80伤害, 速度均为210, 攻击CD减少20%, 支持增伤效果, 其余不变',
                apply: function(player) {
                    // 标记为火箭弹手模式
                    player.buffData.rocketGunner = true;
                    // 禁用原来的连续射击
                    player.buffData.burstShot = false;
                    // 火箭弹速度210
                    player.buffData.projectileSpeedMultiplier = 210 / 300;
                    // 设置大火箭弹伤害
                    player.buffData.rocketDamage = 200;
                    // 设置小火箭弹伤害
                    player.buffData.smallRocketDamage = 80;
                    // 设置爆炸距离
                    player.buffData.rocketExplodeDistance = 600;
                    // 攻击CD减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 1000) * 0.8;
                }
            },
            // 不死战士觉醒buff
            immortal_guaranteedSurvival: {
                name: '保证不死',
                description: '不死战士觉醒: 最大生命值+5%, 每0.5秒回复5点生命值(可与回复神力叠加), 保底机制触发200, 持续5s, CD 7s, 回复CD减少20%, 其余不变',
                apply: function(player) {
                    // 最大生命值提升5%
                    player.maxHealth = Math.floor(player.maxHealth * 1.05);
                    // 保底机制阈值200
                    player.buffData.safetyMechanismThreshold = 200;
                    // 保底机制持续时间5s
                    player.buffData.safetyMechanismDuration = 5000;
                    // 保底机制触发CD 7s
                    player.buffData.safetyMechanismCooldown = 7000;
                    // 回复CD减少20%
                    player.buffData.healCooldown = (player.buffData.healCooldown || 1800) * 0.8;
                    // 每0.5秒回复5点生命值
                    player.buffData.guaranteedSurvivalHeal = true;
                    player.buffData.lastGuaranteedSurvivalHealTime = Date.now();
                }
            },
            immortal_moreHealth: {
                name: '血量多多',
                description: '不死战士觉醒: 最大生命值+10%, 回复CD减少20%, 回复量+30%, 其余不变',
                apply: function(player) {
                    // 保存原来的最大生命值
                    const oldMaxHealth = player.maxHealth;
                    // 保存原来的当前生命值
                    const oldCurrentHealth = player.health;

                    // 提升最大生命值10%
                    player.maxHealth = Math.floor(player.maxHealth * 1.1);

                    // 按原来的百分比调整当前生命值
                    if (oldMaxHealth > 0) {
                        const healthPercentage = oldCurrentHealth / oldMaxHealth;
                        player.health = Math.max(0, Math.min(player.maxHealth, player.maxHealth * healthPercentage));
                    } else {
                        player.health = player.maxHealth;
                    }
                    // 回复CD减少20%
                    player.buffData.healCooldown = (player.buffData.healCooldown || 1800) * 0.8;
                    // 回复量+30%
                    player.buffData.healAmount = Math.floor((player.buffData.healAmount || 100) * 1.3);
                }
            },
            immortal_turnDefenseToAttack: {
                name: '转防为攻',
                description: '不死战士觉醒: 移速+120, 攻击CD减少50%, 攻击伤害+20%, 暴击率+20%',
                apply: function(player) {
                    // 移速+120
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 120;
                    // 攻击CD减少50%
                    player.buffData.attackCooldown = Math.floor((player.buffData.attackCooldown || 600) * 0.5);
                    // 攻击伤害+20%
                    const baseDamage = player.buffData.attackDamage || 70;
                    player.buffData.attackDamage = Math.floor(baseDamage * 1.2);
                    // 暴击率+20%
                    player.buffData.critRate = (player.buffData.critRate || 0.3) + 0.2;
                }
            },
            // 暗影杀手觉醒buff
            assassin_phantom: {
                name: '幻影',
                description: '暗影杀手觉醒: 移速+90(可与移速神力叠加), 伤害+20%, 免伤+10%, 暴击率+20%, 其余不变',
                apply: function(player) {
                    // 移速+90（使用speedAddition属性，这样可以和随机buff的移速+120叠加）
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 90;
                    // 伤害+20%
                    const baseDamage = player.buffData.attackDamage || 80;
                    player.buffData.attackDamage = baseDamage * 1.2;
                    player.buffData.laserSwordDamage = baseDamage * 1.2;
                    // 免伤+10%
                    player.buffData.damageReduction = (player.buffData.damageReduction || 0) + 0.1;
                    // 暴击率+20%
                    player.buffData.critRate = (player.buffData.critRate || 0.2) + 0.2;
                }
            },
            assassin_superLongSword: {
                name: '超长神剑',
                description: '暗影杀手觉醒: 激光剑(变金色)的攻击范围改为以自己为中心, 180像素长度为半径, 伤害+20%, 攻击cd减少30%(可与攻速神力叠加), 其余不变',
                apply: function(player) {
                    // 修改激光剑攻击范围为180像素（9倍手长）
                    player.buffData.laserSwordRange = 9;
                    // 激光剑变为金色
                    player.buffData.goldenSword = true;
                    // 伤害+20%
                    const baseDamage = player.buffData.attackDamage || 80;
                    player.buffData.attackDamage = baseDamage * 1.2;
                    player.buffData.laserSwordDamage = baseDamage * 1.2;
                    // 攻击CD减少30%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 900) * 0.7;
                }
            },
            assassin_spinningTop: {
                name: '旋转陀螺',
                description: '暗影杀手觉醒: 攻击方式改为以自己为中心, 向前方上180°下180°为攻击范围(旋转一圈), 免伤+20%, 攻击cd减少50%(可与攻速神力叠加), 其余不变',
                apply: function(player) {
                    // 启用旋转陀螺模式
                    player.buffData.spinningTop = true;
                    // 免伤+20%
                    player.buffData.damageReduction = (player.buffData.damageReduction || 0) + 0.2;
                    // 攻击CD减少50%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 900) * 0.5;
                }
            },
            // 魅影骑士觉醒buff
            ghostknight_fireEnvoy: {
                name: '火之使者',
                description: '魅影骑士觉醒: 火矛伤害增加20%, 并增加灼烧效果(每0.5s扣对方20点生命值, 持续2.5s, cd2s, 灼烧效果结束后再开始倒计时), 其余不变',
                apply: function(player) {
                    // 火矛伤害增加20% (基础80 * 1.2 = 96)
                    player.buffData.fireEnvoyDamageMultiplier = 1.2;
                    // 启用灼烧效果
                    player.buffData.fireEnvoy = true;
                    player.buffData.burnDamage = 20; // 每0.5秒扣20点生命值
                    player.buffData.burnDuration = 2500; // 持续2.5s
                    player.buffData.burnCooldown = 2000; // cd 2s
                }
            },
            ghostknight_iceGod: {
                name: '冰封战神',
                description: '魅影骑士觉醒: 冰矛伤害扣对手80生命值和80能量值(可与增伤神力叠加), 并减缓敌方当前移速的50%(持续1.5s)(对方脚底显示蓝色小冰晶), 其余不变',
                apply: function(player) {
                    // 修改冰矛伤害
                    player.buffData.iceGodHealthDamage = 80;
                    player.buffData.iceGodEnergyDamage = 80;
                    player.buffData.iceGodSlowDuration = 1500; // 持续1.5s
                    player.buffData.iceGodSlowMultiplier = 0.5; // 减缓50%
                    // 启用冰封战神模式
                    player.buffData.iceGod = true;
                }
            },
            ghostknight_flyingDragon: {
                name: '飞燕巨龙',
                description: '魅影骑士觉醒: 人物显示改成一只东方龙(颜色和玩家颜色一致), 最大生命值+10%, 最大能量值+10%, 移速+60, 攻击cd减少30%, 其余不变',
                apply: function(player) {
                    // 保存原来的最大生命值
                    const oldMaxHealth = player.maxHealth;
                    // 保存原来的当前生命值
                    const oldCurrentHealth = player.health;

                    // 保存原来的最大能量值
                    const oldMaxEnergy = player.maxEnergy;
                    // 保存原来的当前能量值
                    const oldCurrentEnergy = player.energy;

                    // 最大生命值+10%
                    player.maxHealth = Math.floor(oldMaxHealth * 1.1);
                    // 最大能量值+10%
                    player.maxEnergy = Math.floor(oldMaxEnergy * 1.1);

                    // 按原来的百分比调整当前生命值
                    if (oldMaxHealth > 0) {
                        const healthPercentage = oldCurrentHealth / oldMaxHealth;
                        player.health = Math.max(0, Math.min(player.maxHealth, player.maxHealth * healthPercentage));
                    } else {
                        player.health = player.maxHealth;
                    }

                    // 按原来的百分比调整当前能量值
                    if (oldMaxEnergy > 0) {
                        const energyPercentage = oldCurrentEnergy / oldMaxEnergy;
                        player.energy = Math.max(0, Math.min(player.maxEnergy, player.maxEnergy * energyPercentage));
                    } else {
                        player.energy = player.maxEnergy;
                    }

                    // 移速+60（使用speedAddition属性，这样可以和随机buff的移速+120叠加）
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 60;
                    // 攻击CD减少30%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 700) * 0.7;
                    // 启用飞燕巨龙模式（东方龙）
                    player.buffData.flyingDragon = true;
                    player.buffData.dragonType = 'eastern'; // 东方龙
                }
            },
            // 裂空神射手觉醒buff
            sniper_volley: {
                name: '万箭齐发',
                description: '裂空神射手觉醒: 分别向6方向发射一颗子弹, 角度分别为2°, 7°, 12°, -2°, -7°, -12°, 伤害+30%, 攻击cd减少30%, 其余不变',
                apply: function(player) {
                    // 启用万箭齐发模式 - 6方向发射
                    player.buffData.multiShot = true;
                    player.buffData.multiShotCount = 6;
                    player.buffData.multiShotAngles = [2, 7, 12, -2, -7, -12];
                    // 伤害+30%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 50) * 1.3;
                    // 攻击CD减少30%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 700) * 0.7;
                }
            },
            sniper_healingArrow: {
                name: '回复之箭',
                description: '裂空神射手觉醒: 人物显示改成手持绿色大弓箭, 发射的子弹变成以玩家颜色为箭身, 绿色为箭头。若我方子弹命中敌方, 则自身回复50生命值和20能量, 伤害+30%, 攻击cd减少20%, 其余不变',
                apply: function(player) {
                    // 伤害+30%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 50) * 1.3;
                    // 攻击CD减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 700) * 0.8;
                    // 启用回复之箭模式
                    player.buffData.healingArrow = true;
                    // 命中回复生命值
                    player.buffData.healOnHitHealth = 50;
                    // 命中回复能量值
                    player.buffData.healOnHitEnergy = 20;
                }
            },
            sniper_superCrossbow: {
                name: '超级之弩',
                description: '裂空神射手觉醒: 人物显示改成手持金色诸葛弩, 发射的子弹变成以玩家颜色为箭身, 金色为箭头。子弹速度: 360, 伤害+60%, 其余不变',
                apply: function(player) {
                    // 伤害+60%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 50) * 1.6;
                    // 子弹速度360（基础速度300的1.2倍）
                    player.buffData.projectileSpeedMultiplier = 360 / 300;
                    // 启用超级之弩模式
                    player.buffData.superCrossbow = true;
                }
            },
            // 六芒星裁者觉醒buff
            starbreaker_amitabha: {
                name: '阿弥陀佛',
                description: '六芒星裁者觉醒: 以自身为中心, 脚底释放以100像素为半径的金色光圈(圈内显示金色五角星), 免伤+20%, 光圈持续0.6s, 光圈伤害为90(可与增伤神力叠加), 一个光圈只能打出一次伤害, 移速+90, 其余不变',
                apply: function(player) {
                    // 启用阿弥陀佛模式
                    player.buffData.amitabha = true;
                    // 光圈半径100像素
                    player.buffData.amitabhaRadius = 100;
                    // 光圈伤害90
                    player.buffData.amitabhaDamage = 90;
                    // 光圈持续0.6s
                    player.buffData.amitabhaDuration = 600;
                    // 免伤+20%
                    player.buffData.damageReduction = (player.buffData.damageReduction || 0) + 0.2;
                    // 移速+90（使用speedAddition属性）
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 90;
                }
            },
            starbreaker_starMessenger: {
                name: '星之使者',
                description: '六芒星裁者觉醒: 回复cd减少20%, 伤害+20%, 攻击cd减少20%, 每0.5秒回复10点生命值, 发射的子弹变成五角星⭐️(与玩家颜色一致), 其余不变',
                apply: function(player) {
                    // 启用星之使者模式
                    player.buffData.starMessenger = true;
                    // 回复cd减少20%
                    player.buffData.healCooldown = (player.buffData.healCooldown || 2000) * 0.8;
                    // 伤害+20%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 60) * 1.2;
                    // 攻击cd减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 700) * 0.8;
                    // 每0.5秒回复10点生命值
                    player.buffData.starMessengerHeal = true;
                    player.buffData.lastStarMessengerHealTime = Date.now();
                }
            },
            starbreaker_planetarySpaceship: {
                name: '行星飞船',
                description: '六芒星裁者觉醒: 最大生命值提升10%, 人物显示变成一艘外星飞船(颜色和玩家颜色一致), 子弹变为激光(颜色和玩家颜色一致), 攻击方式: 连续向前方发射2道激光, 每道激光间隔0.15s, 移速+100, 激光伤害: 80(可与增伤神力叠加), 攻击cd减少40%, 其余不变',
                apply: function(player) {
                    // 保存原来的最大生命值
                    const oldMaxHealth = player.maxHealth;
                    // 最大生命值提升10%
                    player.maxHealth = Math.floor(oldMaxHealth * 1.1);
                    // 调整当前生命值比例
                    if (oldMaxHealth > 0) {
                        const healthPercentage = player.health / oldMaxHealth;
                        player.health = Math.max(0, Math.min(player.maxHealth, player.maxHealth * healthPercentage));
                    }
                    // 激光伤害80
                    player.buffData.attackDamage = 80;
                    // 移速+100（使用speedAddition属性）
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 100;
                    // 攻击cd减少40%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 700) * 0.6;
                    // 启用行星飞船模式
                    player.buffData.planetarySpaceship = true;
                    // 启用激光发射
                    player.buffData.laser = true;
                    // 2道激光，间隔0.15s
                    player.buffData.laserCount = 2;
                    player.buffData.laserInterval = 150;
                }
            },
            // 回旋镖投手觉醒buff
            boomerangthrower_moreIsBetter: {
                name: '越多越好',
                description: '回旋镖投手觉醒: 攻击方式: 以自己为中心, 发射三个回旋镖(发射间隔为0.2s), 以弧形轨迹飞去, 离自己500像素距离后, 再以直线轨迹飞回自身现有位置(一个回旋镖对对手只能造成一次伤害)',
                apply: function(player) {
                    // 启用越多越好模式
                    player.buffData.moreIsBetter = true;
                    // 发射三个回旋镖
                    player.buffData.boomerangCount = 3;
                    // 发射间隔0.2s
                    player.buffData.boomerangDelay = 200;
                    // 回旋镖最大距离500像素
                    player.buffData.boomerangMaxDistance = 500;
                    // 启用弧形轨迹飞出，直线轨迹飞回
                    player.buffData.arcTrajectory = true;
                }
            },
            boomerangthrower_fasterIsBetter: {
                name: '越快越好',
                description: '回旋镖投手觉醒: 回旋镖速度: 180, 伤害+20%, 攻击cd减少50%, 移速+60',
                apply: function(player) {
                    // 伤害+20%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 35) * 1.2;
                    // 回旋镖速度180（基础速度150的1.2倍）
                    player.buffData.projectileSpeedMultiplier = 180 / 150;
                    // 攻击cd减少50%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 1000) * 0.5;
                    // 移速+60（使用speedAddition属性）
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 60;
                }
            },
            boomerangthrower_superBoomerang: {
                name: '超强回旋镖',
                description: '回旋镖投手觉醒: 回旋镖变大至原来的1.6倍, 伤害+30%, 攻击cd减少20%, 若回旋镖命中人, 则自身回复40点生命值',
                apply: function(player) {
                    // 伤害+30%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 35) * 1.3;
                    // 回旋镖大小1.6倍
                    player.buffData.boomerangScale = 1.6;
                    // 攻击cd减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 1000) * 0.8;
                    // 命中回复40点生命值
                    player.buffData.healOnHit = 40;
                }
            },
            // 金盾战神觉醒buff
            goldshield_reflectReflect: {
                name: '反弹反弹',
                description: '金盾战神觉醒: 防御形态: 长按"攻击"键时, 自身受到敌方原伤害的0.3倍, 自身每1秒回复15点生命值, 每秒消耗25点能量, 回复cd减少20%, 反弹伤害: 3倍, 其余不变',
                apply: function(player) {
                    // 启用反弹反弹模式
                    player.buffData.reflectReflect = true;
                    // 防御形态自身受到的伤害降低到0.3倍
                    player.buffData.defenseSelfDamageMultiplier = 0.3;
                    // 每1秒回复15点生命值（防御形态长按攻击键）
                    player.buffData.defenseHealPerSecond = 15;
                    // 每秒消耗25点能量（防御形态长按攻击键）
                    player.buffData.defenseEnergyPerSecond = 25;
                    // 回复cd减少20%
                    player.buffData.healCooldown = (player.buffData.healCooldown || 2000) * 0.8;
                    // 反弹伤害3倍
                    player.buffData.reflectDamageMultiplier = 3;
                }
            },
            goldshield_wisdomSelfPreservation: {
                name: '明哲保身',
                description: '金盾战神觉醒: 触发cd: 6s, 当自身血量低至120时, 扣除自身300能量值并触发无敌状态2s(不受任何伤害), 弹出页面显示. 回复量+10%, 回复cd减少20%. 只有当无敌状态结束时, 才开始触发cd倒计时. 玩家相应的左/右上角的buff框内第三行显示"明哲保身"倒计时, 第四行显示触发cd剩余时间.',
                apply: function(player) {
                    // 启用明哲保身模式
                    player.buffData.wisdomSelfPreservation = true;
                    // 触发阈值120
                    player.buffData.wisdomThreshold = 120;
                    // 触发CD 6秒
                    player.buffData.wisdomCooldown = 6000;
                    // 无敌状态持续2秒
                    player.buffData.wisdomDuration = 2000;
                    // 触发需要消耗300能量
                    player.buffData.wisdomEnergyCost = 300;
                    // 回复量+10%
                    player.buffData.healAmount = (player.buffData.healAmount || 45) * 1.1;
                    // 回复cd减少20%
                    player.buffData.healCooldown = (player.buffData.healCooldown || 2000) * 0.8;
                    // 初始化明哲保身状态
                    player.buffData.wisdomLastTrigger = 0;
                    player.buffData.wisdomActive = false;
                    player.buffData.wisdomStartTime = 0;
                    // cd从无敌结束开始计时
                    player.buffData.wisdomCooldownAfterEnd = true;
                }
            },
            goldshield_flyingShieldWarrior: {
                name: '飞盾战士',
                description: '金盾战神觉醒: 攻击形态下分别向4个方向发射一个金色小盾牌, 角度分别为3°, 10°, -3°, -10°. 伤害+20%, 其余不变',
                apply: function(player) {
                    // 启用飞盾战士模式
                    player.buffData.flyingShieldWarrior = true;
                    // 伤害+20%
                    player.buffData.attackDamage = (player.buffData.attackDamage || 55) * 1.2;
                    // 4个方向的角度
                    player.buffData.shieldAngles = [3, 10, -3, -10];
                }
            },
            // 炸弹兵觉醒buff
            bomber_chainBomb: {
                name: '连环炸弹',
                description: '炸弹兵觉醒: 移速+60, 攻击cd减少20%, 投掷模式下连续扔2个小炸弹, 每个炸弹伤害提升30%, 间隔0.22s, 若炸到敌方自身回复30点生命值',
                apply: function(player) {
                    // 移速+60
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 60;
                    // 攻击CD减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 600) * 0.8;
                    player.buffData.placeAttackCooldown = (player.buffData.placeAttackCooldown || 800) * 0.8;
                    // 启用连环炸弹模式
                    player.buffData.chainBomb = true;
                    // 连续扔2个炸弹
                    player.buffData.chainBombCount = 2;
                    // 炸弹间隔0.22s
                    player.buffData.chainBombInterval = 220;
                    // 每个炸弹伤害提升30%
                    player.buffData.chainBombDamageMultiplier = 1.3;
                    // 炸到敌方回复30点生命值
                    player.buffData.chainBombHealOnHit = 30;
                }
            },
            bomber_timedBlast: {
                name: '定时爆破',
                description: '炸弹兵觉醒: 放置模式下定时炸弹倒计时1.5s, 移速+90, 伤害+20%, 攻击cd减少20%, 爆炸半径220像素, 伤害110*(1+0.2+增伤神力), 减少90能量值',
                apply: function(player) {
                    // 移速+90
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 90;
                    // 伤害+20%
                    player.buffData.placeExplosionDamage = (player.buffData.placeExplosionDamage || 110) * 1.2;
                    // 攻击CD减少20%
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 600) * 0.8;
                    player.buffData.placeAttackCooldown = (player.buffData.placeAttackCooldown || 800) * 0.8;
                    // 启用定时爆破模式
                    player.buffData.timedBlast = true;
                    // 定时炸弹倒计时改为1.5s
                    player.buffData.timedBlastCountdown = 1500;
                    // 爆炸半径220像素
                    player.buffData.timedBlastRadius = 220;
                    // 减少90能量值
                    player.buffData.timedBlastEnergyDrain = 90;
                }
            },
            bomber_selfDestruct: {
                name: '炸弹附体',
                description: '炸弹兵觉醒: 生命值低于200时进入自爆状态(cd:8s), 消耗全部能量, 玩家变成大炸弹, 移速+90, 持续3秒后爆炸, 爆炸半径300像素, 造成自身当前生命值70%的伤害, 自爆状态下免伤+40%, 每0.5秒回复20点生命值, cd从自爆结束后开始倒计时',
                apply: function(player) {
                    // 启用自爆模式
                    player.buffData.selfDestruct = true;
                    // 自爆触发阈值200生命值
                    player.buffData.selfDestructThreshold = 200;
                    // 自爆CD 8秒
                    player.buffData.selfDestructCooldown = 8000;
                    // 自爆持续时间3秒
                    player.buffData.selfDestructDuration = 3000;
                    // 移速+90
                    player.buffData.selfDestructSpeedAddition = 90;
                    // 爆炸半径300像素
                    player.buffData.selfDestructRadius = 300;
                    // 伤害为当前生命值的70%
                    player.buffData.selfDestructDamageMultiplier = 0.7;
                    // 免伤+40%
                    player.buffData.selfDestructDamageReduction = 0.4;
                    // 每0.5秒回复20点生命值
                    player.buffData.selfDestructHealAmount = 20;
                    player.buffData.selfDestructHealInterval = 500;
                    // 初始化自爆状态
                    player.buffData.selfDestructActive = false;
                    player.buffData.selfDestructStartTime = 0;
                    player.buffData.selfDestructLastHealTime = 0;
                    player.buffData.selfDestructLastTrigger = 0;
                    player.buffData.selfDestructEndTime = 0;
                    // cd从自爆结束后开始计时
                    player.buffData.selfDestructCooldownAfterEnd = true;
                }
            },
            // 铁拳宗师觉醒buff
            ironfist_berserkerFist: {
                name: '狂暴之拳',
                description: '铁拳宗师觉醒: 移速+60, 攻击伤害+30%, 攻击cd减少20%, 出拳间隔减少30%, 第5拳伤害+50%, 暴击率+30%',
                apply: function(player) {
                    player.buffData.berserkerFist = true;
                    player.buffData.speedAddition = (player.buffData.speedAddition || 0) + 60;
                    player.buffData.attackDamage = (player.buffData.attackDamage || 40) * 1.3;
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 2000) * 0.8;
                    player.buffData.punchInterval = (player.buffData.punchInterval || 250) * 0.7;
                    player.buffData.finalPunchDamageMultiplier = (player.buffData.finalPunchDamageMultiplier || 2) * 1.5;
                    player.buffData.critRate = (player.buffData.critRate || 0.15) + 0.3;
                }
            },
            ironfist_steelBody: {
                name: '钢铁之躯',
                description: '铁拳宗师觉醒: 最大生命值+10%, 最大能量值+20%, 免伤+15%, 攻击CD减少20%, 每命中一拳回复10点生命值',
                apply: function(player) {
                    player.buffData.steelBody = true;
                    const oldMaxHealth = player.maxHealth;
                    const oldCurrentHealth = player.health;
                    const oldMaxEnergy = player.maxEnergy;
                    const oldCurrentEnergy = player.energy;

                    player.maxHealth = Math.floor(oldMaxHealth * 1.1);
                    if (oldMaxHealth > 0) {
                        player.health = Math.max(0, Math.min(player.maxHealth, Math.floor(player.maxHealth * (oldCurrentHealth / oldMaxHealth))));
                    }

                    player.maxEnergy = Math.floor(oldMaxEnergy * 1.2);
                    if (oldMaxEnergy > 0) {
                        player.energy = Math.max(0, Math.min(player.maxEnergy, Math.floor(player.maxEnergy * (oldCurrentEnergy / oldMaxEnergy))));
                    }

                    player.buffData.damageReduction = (player.buffData.damageReduction || 0) + 0.15;
                    player.buffData.attackCooldown = (player.buffData.attackCooldown || 2000) * 0.8;
                    player.buffData.steelBodyHealOnHit = 10;
                }
            },
            ironfist_marsFist: {
                name: '火星大力拳',
                description: '铁拳宗师觉醒: 攻击范围+30%(130px→169px), 攻击伤害+50%, 第5拳变成向前发射一个大拳头, 击退效果提升至150像素, 眩晕时长提升至2s',
                apply: function(player) {
                    player.buffData.marsFist = true;
                    player.buffData.punchRange = (player.buffData.punchRange || 130) * 1.3;
                    player.buffData.attackDamage = (player.buffData.attackDamage || 40) * 1.5;
                    player.buffData.marsBigFist = true;
                    player.buffData.finalPunchKnockback = 150;
                    player.buffData.finalPunchStunDuration = 2000;
                }
            }
        };

        // 初始效果（无BUFF时的默认值）
        const INITIAL_VALUES = {
            health: 100,
            maxHealth: 100,
            energy: 100,
            maxEnergy: 100,
            attackDamage: 20,
            attackEnergyCost: 20,
            attackCooldown: 1000, // 1秒
            healEnergyCost: 50,
            healAmount: 30,
            healCooldown: 5000, // 5秒
            energyRecoveryRate: 2, // 每秒回复2点能量
            speedMultiplier: 1,
            projectileSpeedMultiplier: 1
        };

        // BUFF定义
        const BUFFS = {
            machinegun: {
                name: "机关枪手",
                description: "生命值: 780, 能量值: 230, 基础移速: 360, 子弹速度: 240, 攻击伤害: 60/颗, 攻击消耗: 15能量, 攻击CD: 1s, 回复消耗: 40能量, 回复量: 70, 回复CD: 2s, 暴击率: 10%, 暴击倍率: 2, 防御力: 0, 免伤率: 0%, 攻击方式: 不同时发射3颗子弹, 子弹发射间隔0.2s",
                apply: function(player) {
                    player.maxHealth = 780;
                    player.health = 780;
                    player.maxEnergy = 230;
                    player.energy = 230;
                    player.buffData.attackDamage = 60;
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 1000;
                    player.buffData.healEnergyCost = 40;
                    player.buffData.healAmount = 70;
                    player.buffData.healCooldown = 2000;
                    player.buffData.speedMultiplier = 1.2;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 0.8;
                    player.buffData.burstShot = true;
                    player.buffData.burstCount = 3;
                    player.buffData.burstDelay = 200;
                    player.buffData.critRate = 0.1;
                    player.buffData.critMultiplier = 2;
                }
            },
            immortal: {
                name: "不死战士",
                description: "生命值: 930, 能量值: 200, 移速: 300, 子弹速度: 360, 攻击伤害: 70, 攻击消耗: 15能量, 攻击CD: 0.6s, 回复消耗: 40能量, 回复量: 100, 回复CD: 2s, 暴击率: 30%, 暴击倍率: 2, 防御力: 20, 免伤率: 0%, 回复后加速1.5s(移速+80), 保底机制: 生命<100触发, 回复80能量+免伤60%(3s), 触发CD: 5s",
                apply: function(player) {
                    player.maxHealth = 930;
                    player.health = 930;
                    player.maxEnergy = 200;
                    player.energy = 200;
                    player.buffData.attackDamage = 70;
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 600;
                    player.buffData.healEnergyCost = 40;
                    player.buffData.healAmount = 100;
                    player.buffData.healCooldown = 2000;
                    player.buffData.speedMultiplier = 1;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 1.2;
                    player.buffData.multiShot = false;
                    player.buffData.healBoost = {
                        duration: 1500,
                        speedAddition: 80,
                        speedMultiplier: 1,
                        active: false,
                        startTime: 0
                    };
                    player.buffData.immortal = true;
                    player.buffData.safetyMechanism = true;
                    player.buffData.safetyMechanismThreshold = 100;
                    player.buffData.safetyMechanismTriggered = false;
                    player.buffData.safetyMechanismCooldown = 5000;
                    player.buffData.safetyMechanismLastTrigger = 0;
                    player.buffData.safetyMechanismDuration = 3000;
                    player.buffData.safetyMechanismActive = false;
                    player.buffData.safetyMechanismDamageReduction = 0.6;
                    player.buffData.safetyMechanismEnergyRestore = 80;
                    player.buffData.defense = 20;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.3;
                    player.buffData.critMultiplier = 2;
                }
            },
            assassin: {
                name: "暗影杀手",
                description: "生命值: 630, 能量值: 240, 移速: 530, 挥剑速度: 300, 攻击伤害: 90, 攻击消耗: 25能量, 攻击CD: 0.9s, 回复消耗: 30能量, 回复量: 30, 回复CD: 0.6s, 暴击率: 20%, 暴击倍率: 1.5, 防御力: 0, 免伤率: 0%, 激光剑(80像素半径, ±60°, 伤害80), 攻击后加速0.7s(移速+80), 砍中回复20生命",
                apply: function(player) {
                    player.maxHealth = 630;
                    player.health = 630;
                    player.maxEnergy = 240;
                    player.energy = 240;
                    player.buffData.attackDamage = 90;
                    player.buffData.attackEnergyCost = 25;
                    player.buffData.attackCooldown = 900;
                    player.buffData.healEnergyCost = 30;
                    player.buffData.healAmount = 30;
                    player.buffData.healCooldown = 600;
                    player.buffData.speedMultiplier = 530 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 1;
                    player.buffData.swordSwingSpeed = 300;
                    player.buffData.multiShot = false;
                    player.buffData.laserSword = true;
                    player.buffData.laserSwordRange = 4; // 4倍手长(80像素)
                    player.buffData.laserSwordDamage = 80; // 激光剑伤害
                    player.buffData.attackBoost = {
                        duration: 700,
                        speedAddition: 80, // 攻击后移速+80
                        active: false,
                        startTime: 0
                    };
                    player.buffData.lifestealOnHit = 20; // 砍中回复20生命
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.2;
                    player.buffData.critMultiplier = 1.5;
                }
            },
            ghostknight: {
                name: "魅影骑士",
                description: "生命值: 850, 能量值: 290, 基础移速: 440, 子弹速度: 280, 攻击伤害: 80/50, 攻击消耗: 15能量, 攻击CD: 0.7s, 回复消耗: 50能量, 回复量: 90, 回复CD: 1.6s, 暴击率: 20%, 暴击倍率: 2, 防御力: 0, 免伤率: 0%, 火矛伤害80, 冰矛扣50生命+30能量+减速30%(1.5s), 攻击后加速1s(移速+60), 3发长矛(±7°)",
                apply: function(player) {
                    player.maxHealth = 850;
                    player.health = 850;
                    player.maxEnergy = 290;
                    player.energy = 290;
                    player.buffData.attackDamage = 80; // 火矛伤害
                    player.buffData.iceSpearHealthDamage = 50; // 冰矛生命伤害
                    player.buffData.iceSpearEnergyDamage = 30; // 冰矛能量伤害
                    player.buffData.iceSpearSlowMultiplier = 0.3; // 冰矛减速30%
                    player.buffData.iceSpearSlowDuration = 1500; // 冰矛减速持续1.5s
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 700;
                    player.buffData.healEnergyCost = 50;
                    player.buffData.healAmount = 90;
                    player.buffData.healCooldown = 1600;
                    player.buffData.speedMultiplier = 440 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 280 / 300;
                    player.buffData.multiShot = true;
                    player.buffData.multiShotCount = 3;
                    player.buffData.multiShotAngles = [7, 0, -7]; // 第一个+7°, 第二个0°, 第三个-7°
                    player.buffData.attackBoost = {
                        duration: 1000,
                        speedAddition: 60, // 攻击后移速+60
                        active: false,
                        startTime: 0
                    };
                    player.buffData.ghostknight = true;
                    player.buffData.spearType = 'fire'; // fire 或 ice
                    player.spearType = 'fire';
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.2;
                    player.buffData.critMultiplier = 2;
                }
            },
            sniper: {
                name: "裂空神射手",
                description: "生命值: 760, 能量值: 260, 基础移速: 380, 子弹速度: 260, 攻击伤害: 50, 攻击消耗: 15能量, 攻击CD: 0.7s, 回复消耗: 40能量, 回复量: 70, 回复CD: 1.6s, 暴击率: 10%, 暴击倍率: 2, 防御力: 0, 免伤率: 0%, 攻击后加速0.8s(移速+60), 4发扇形(4°,15°,-4°,-15°)",
                apply: function(player) {
                    player.maxHealth = 760;
                    player.health = 760;
                    player.maxEnergy = 260;
                    player.energy = 260;
                    player.buffData.attackDamage = 50;
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 700;
                    player.buffData.healEnergyCost = 40;
                    player.buffData.healAmount = 70;
                    player.buffData.healCooldown = 1600;
                    player.buffData.speedMultiplier = 380 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 260 / 300;
                    player.buffData.multiShot = true;
                    player.buffData.multiShotCount = 4;
                    player.buffData.multiShotAngles = [4, 15, -4, -15];
                    player.buffData.attackBoost = {
                        duration: 800,
                        speedAddition: 60, // 攻击后移速+60
                        active: false,
                        startTime: 0
                    };
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.1;
                    player.buffData.critMultiplier = 2;
                }
            },
            starbreaker: {
                name: "六芒星裁者",
                description: "生命值: 800, 能量值: 310, 基础移速: 360, 子弹速度: 350, 攻击伤害: 60, 攻击消耗: 12能量, 攻击CD: 0.6s, 回复消耗: 30能量, 回复量: 70, 回复CD: 1.7s, 暴击率: 15%, 暴击倍率: 2, 防御力: 0, 免伤率: 0%, 攻击方式: 6方向延时发射(间隔0.06s), 攻击后加速0.8s(移速+90)",
                apply: function(player) {
                    player.maxHealth = 800;
                    player.health = 800;
                    player.maxEnergy = 310;
                    player.energy = 310;
                    player.buffData.attackDamage = 60;
                    player.buffData.attackEnergyCost = 12;
                    player.buffData.attackCooldown = 600;
                    player.buffData.healEnergyCost = 30;
                    player.buffData.healAmount = 70;
                    player.buffData.healCooldown = 1700;
                    player.buffData.speedMultiplier = 360 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 350 / 300;
                    player.buffData.multiShot = true;
                    player.buffData.multiShotCount = 6;
                    player.buffData.multiShotAngles = [0, 60, 120, 180, 240, 300];
                    player.buffData.multiShotDelay = 60; // 子弹间隔60ms
                    player.buffData.attackBoost = {
                        duration: 800,
                        speedAddition: 90, // 攻击后移速+90
                        active: false,
                        startTime: 0
                    };
                    player.buffData.starbreaker = true; // 标记为六芒星裁者
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.15;
                    player.buffData.critMultiplier = 2;
                }
            },
            boomerangthrower: {
                name: "回旋镖投手",
                description: "生命值: 710, 能量值: 240, 基础移速: 350, 回旋镖速度: 100, 攻击伤害: 35/个, 攻击消耗: 18能量, 攻击CD: 0.9s, 回复消耗: 30能量, 回复量: 70, 回复CD: 2s, 暴击率: 10%, 暴击倍率: 2, 防御力: 0, 免伤率: 0%, 发射两个回旋镖(间隔0.3s), 飞行650px后直线返回",
                apply: function(player) {
                    player.maxHealth = 710;
                    player.health = 710;
                    player.maxEnergy = 240;
                    player.energy = 240;
                    player.buffData.attackDamage = 35;
                    player.buffData.attackEnergyCost = 18;
                    player.buffData.attackCooldown = 900;
                    player.buffData.healEnergyCost = 30;
                    player.buffData.healAmount = 70;
                    player.buffData.healCooldown = 2000;
                    player.buffData.speedMultiplier = 350 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 100 / 300;
                    player.buffData.multiShot = false;
                    player.buffData.boomerang = true; // 标记为回旋镖投手
                    player.buffData.boomerangCount = 2; // 发射两个回旋镖
                    player.buffData.boomerangDelay = 300; // 发射间隔300ms
                    player.buffData.boomerangDistance = 650; // 飞行650像素后返回
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.1;
                    player.buffData.critMultiplier = 2;
                }
            },
            goldshield: {
                name: "金盾战神",
                description: "生命值:870 能量值:340 基础移速:370(攻击形态)/270(防御形态) 子弹速度:330 攻击伤害:80/60 攻击消耗:15能量 攻击CD:0.6s 回复消耗:40能量 回复量:80 回复CD:1.7s 暴击率:10% 暴击倍率:2 防御力:0/10 免伤率:0% 双形态(B键切换):(1)攻击形态:金色盾牌(2.5倍大小伤害80)移动700px后停留0.2s反弹,移速370,攻击加速(移速+60)持续0.8s (2)防御形态:受到0.8倍伤害,长按攻击:反弹子弹(速度210,2倍伤害反弹一次),回复5生命/秒消耗20能量/秒,受到0.4倍伤害,暗影杀手/铁拳宗师攻击反弹1倍伤害受到0.4倍伤害,移速270,点攻击发射普通子弹(伤害60)",
                apply: function(player) {
                    player.maxHealth = 870;
                    player.health = 870;
                    player.maxEnergy = 340;
                    player.energy = 340;
                    player.buffData.attackDamage = 80; // 攻击形态金色盾牌伤害
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 600;
                    player.buffData.healEnergyCost = 40;
                    player.buffData.healAmount = 80;
                    player.buffData.healCooldown = 1700;
                    player.buffData.speedMultiplier = 370 / 300; // 攻击形态移速
                    player.buffData.defenseSpeedMultiplier = 270 / 300; // 防御形态移速
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 330 / 300;
                    player.buffData.multiShot = false;
                    player.buffData.goldshield = true; // 标记为金盾战神
                    player.form = 'attack'; // 初始为攻击形态: 'attack' 或 'defense'
                    player.formSwitchTime = 0; // 形态切换时间(用于反弹判定)
                    // 防御形态免伤参数（使用乘数而非减免百分比）
                    player.buffData.defenseDamageMultiplier = 0.8; // 防御形态受到0.8倍伤害（免伤20%）
                    player.buffData.defenseBlockingDamageMultiplier = 0.4; // 防御形态长按攻击受到0.4倍伤害（免伤60%）
                    // 防御形态反弹参数
                    player.buffData.reflectSpeedMultiplier = 210 / 300; // 反弹速度210
                    player.buffData.reflectDamageMultiplier = 2; // 反弹伤害2倍
                    // 防御形态普通子弹伤害
                    player.buffData.defenseBulletDamage = 60; // 修改为60
                    // 防御形态长按回复
                    player.buffData.defenseHealPerSecond = 5; // 每秒回复5点生命值
                    player.buffData.defenseEnergyPerSecond = 20; // 每秒消耗20点能量
                    // 防御形态暗影杀手反弹伤害（改为1倍）
                    player.buffData.defenseLaserSwordReflectDamage = 1; // 暗影杀手攻击反弹1倍伤害
                    // 防御形态铁拳宗师反弹伤害（改为1倍）
                    player.buffData.defenseIronFistReflectDamage = 1; // 铁拳宗师攻击反弹1倍伤害
                    // 攻击后加速
                    player.buffData.attackBoost = {
                        duration: 800,
                        speedAddition: 60, // 攻击后移速+60
                        active: false,
                        startTime: 0
                    };
                    player.buffData.defense = 0; // 攻击形态防御力
                    player.buffData.defenseDefense = 10; // 防御形态防御力
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.1;
                    player.buffData.critMultiplier = 2;
                }
            },
            bomber: {
                name: "炸弹兵",
                description: "生命值:750 能量值:260 基础移速:360 子弹速度:270 攻击伤害:50/80/110 攻击消耗:15能量 攻击CD:0.6s/0.8s 回复消耗:40能量 回复量:70 回复CD:1.8s 暴击率:10% 暴击倍率:2 防御力:0 免伤率:0% 每释放一次攻击都有1s的加速(当前移速+60) 双形态(E键切换):(1)投掷模式:攻击CD:0.6s 攻击方式:向前方800像素以抛物线路径投掷一个小炸弹。小炸弹飞行途中,若碰到敌方,则直接造成50伤害。若飞行到终点,则直接以炸弹自身,100像素为半径爆炸,爆炸范围内,敌人受到一次80伤害。人物显示:火柴人单手拿着一个炸弹(颜色跟玩家一致即可) (2)放置模式:攻击CD:0.8s 攻击方式:在脚底下放置定时炸弹后,定时炸弹进入2s倒计时。倒计时结束,以定时炸弹自身为中心,130像素为半径就行爆炸,爆炸范围内敌人受到一次110伤害和减少30能量值。当敌方碰到定时炸弹时,定时炸弹不爆炸,也不会对敌方造成伤害。人物显示:火柴人双手拿着一个定时炸弹(颜色跟玩家一致即可)",
                apply: function(player) {
                    player.maxHealth = 750;
                    player.health = 750;
                    player.maxEnergy = 260;
                    player.energy = 260;
                    player.buffData.attackDamage = 50; // 投掷模式碰撞伤害
                    player.buffData.throwExplosionDamage = 80; // 投掷模式爆炸伤害
                    player.buffData.placeExplosionDamage = 110; // 放置模式爆炸伤害
                    player.buffData.placeEnergyDrain = 30; // 放置模式能量消耗
                    player.buffData.attackEnergyCost = 15;
                    player.buffData.attackCooldown = 600; // 投掷模式CD
                    player.buffData.placeAttackCooldown = 800; // 放置模式CD
                    player.buffData.healEnergyCost = 40;
                    player.buffData.healAmount = 70;
                    player.buffData.healCooldown = 1800;
                    player.buffData.speedMultiplier = 360 / 300; // 基础移速
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 270 / 300;
                    player.buffData.multiShot = false;
                    player.buffData.bomber = true; // 标记为炸弹兵
                    player.form = 'throw'; // 初始为投掷模式: 'throw' 或 'place'
                    player.formSwitchTime = 0;
                    // 攻击后加速
                    player.buffData.attackBoost = {
                        duration: 1000,
                        speedAddition: 60, // 移速+60
                        active: false,
                        startTime: 0
                    };
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.1;
                    player.buffData.critMultiplier = 2;
                }
            },
            ironfist: {
                name: "铁拳宗师",
                description: "生命值:690 能量值:270 基础移速:450 出拳速度:0.3s/0.6s 攻击伤害:40 攻击消耗:60能量 攻击CD:2s 回复消耗:30能量 回复量:30 回复CD:0.8s 暴击率:15% 暴击倍率:2 防御力:0 免伤率:0% 连续向前方130像素出拳5次,前4次出拳间隔0.3s,第4次出拳结束后蓄力0.6s,发出第5次重拳,伤害翻倍并击退敌方100像素(若将对方打到边界则眩晕0.8s)。每受到3次攻击,第4次只受50%伤害。每打到对方一拳,回复8点能量。",
                apply: function(player) {
                    player.maxHealth = 690;
                    player.health = 690;
                    player.maxEnergy = 270;
                    player.energy = 270;
                    player.buffData.attackDamage = 40;
                    player.buffData.attackEnergyCost = 60;
                    player.buffData.attackCooldown = 2000;
                    player.buffData.healEnergyCost = 30;
                    player.buffData.healAmount = 30;
                    player.buffData.healCooldown = 800;
                    player.buffData.speedMultiplier = 450 / 300;
                    player.buffData.energyRecoveryRate = INITIAL_VALUES.energyRecoveryRate;
                    player.buffData.projectileSpeedMultiplier = 1;
                    player.buffData.multiShot = false;
                    player.buffData.ironfist = true;
                    player.buffData.punchRange = 130;
                    player.buffData.punchInterval = 300;
                    player.buffData.punchChargeTime = 600;
                    player.buffData.punchCount = 5;
                    player.buffData.finalPunchMultiplier = 2;
                    player.buffData.knockbackDistance = 100;
                    player.buffData.knockbackStunDuration = 800;
                    player.buffData.punchDamageReduction = 0.5;
                    player.buffData.ironFistHitsTaken = 0;
                    player.buffData.ironFistHitThreshold = 3;
                    player.buffData.energyOnHit = 8;
                    player.buffData.defense = 0;
                    player.buffData.damageReduction = 0;
                    player.buffData.critRate = 0.15;
                    player.buffData.critMultiplier = 2;
                }
            },
        };

        // 游戏常量
        const PLAYER_SIZE = 20;
        const PROJECTILE_SIZE = 8;
        const GAME_END_DELAY = 3000;


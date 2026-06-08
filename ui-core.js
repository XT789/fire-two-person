        // DOM元素
        const canvas = document.getElementById('gameCanvas');
        const ctx = canvas.getContext('2d');
        const messageElement = document.getElementById('gameMessage');
        const startGameBtn = document.getElementById('startGameBtn');
        const gameStartTimeElement = document.getElementById('gameStartTime');
        const gameDurationElement = document.getElementById('gameDuration');
        const energyRecoveryRateElement = document.getElementById('energyRecoveryRate');
        const energyRecoveryCard = document.getElementById('energyRecoveryCard');
        const gameAreaWrapper = document.getElementById('gameAreaWrapper');
        const frenzyOverlay = document.getElementById('frenzyOverlay');
        
        // 状态显示元素
        const player1HealthValue = document.getElementById('player1HealthValue');
        const player2HealthValue = document.getElementById('player2HealthValue');
        const player1EnergyValue = document.getElementById('player1EnergyValue');
        const player2EnergyValue = document.getElementById('player2EnergyValue');
        const player1HealthBar = document.getElementById('player1HealthBar');
        const player2HealthBar = document.getElementById('player2HealthBar');
        const player1EnergyBar = document.getElementById('player1EnergyBar');
        const player2EnergyBar = document.getElementById('player2EnergyBar');
        
        // 护盾值显示元素
        const player1ShieldBar = document.getElementById('player1ShieldBar');
        const player2ShieldBar = document.getElementById('player2ShieldBar');
        const player1ShieldValue = document.getElementById('player1ShieldValue');
        const player2ShieldValue = document.getElementById('player2ShieldValue');
        
        // 游戏模式显示元素
        const gameModeDisplay = document.getElementById('gameModeDisplay');
        
        // 玩家属性显示元素
        const player1AttackDamage = document.getElementById('player1AttackDamage');
        const player1AttackCDVal = document.getElementById('player1AttackCDVal');
        const player1HealCDVal = document.getElementById('player1HealCDVal');
        const player1Speed = document.getElementById('player1Speed');
        const player1CritRate = document.getElementById('player1CritRate');
        const player1Defense = document.getElementById('player1Defense');
        const player1DamageReduction = document.getElementById('player1DamageReduction');
        const player1RandomBuff = document.getElementById('player1RandomBuff');
        const player1AwakeningBuff = document.getElementById('player1AwakeningBuff');
        
        const player2AttackDamage = document.getElementById('player2AttackDamage');
        const player2AttackCDVal = document.getElementById('player2AttackCDVal');
        const player2HealCDVal = document.getElementById('player2HealCDVal');
        const player2Speed = document.getElementById('player2Speed');
        const player2CritRate = document.getElementById('player2CritRate');
        const player2Defense = document.getElementById('player2Defense');
        const player2DamageReduction = document.getElementById('player2DamageReduction');
        const player2RandomBuff = document.getElementById('player2RandomBuff');
        const player2AwakeningBuff = document.getElementById('player2AwakeningBuff');
        
        // 属性箭头元素
        const player1AttackDamageArrow = document.getElementById('player1AttackDamageArrow');
        const player1AttackCDArrow = document.getElementById('player1AttackCDArrow');
        const player1HealCDArrow = document.getElementById('player1HealCDArrow');
        const player1SpeedArrow = document.getElementById('player1SpeedArrow');
        const player1CritRateArrow = document.getElementById('player1CritRateArrow');
        const player1DefenseArrow = document.getElementById('player1DefenseArrow');
        const player1DamageReductionArrow = document.getElementById('player1DamageReductionArrow');
        
        const player2AttackDamageArrow = document.getElementById('player2AttackDamageArrow');
        const player2AttackCDArrow = document.getElementById('player2AttackCDArrow');
        const player2HealCDArrow = document.getElementById('player2HealCDArrow');
        const player2SpeedArrow = document.getElementById('player2SpeedArrow');
        const player2CritRateArrow = document.getElementById('player2CritRateArrow');
        const player2DefenseArrow = document.getElementById('player2DefenseArrow');
        const player2DamageReductionArrow = document.getElementById('player2DamageReductionArrow');
        
        // BUFF指示器
        const player1BuffIndicator = document.getElementById('player1BuffIndicator');
        const player2BuffIndicator = document.getElementById('player2BuffIndicator');
        
        // 冷却显示元素
        const player1AttackCD = document.getElementById('player1AttackCD');
        const player1HealCD = document.getElementById('player1HealCD');
        const player2AttackCD = document.getElementById('player2AttackCD');
        const player2HealCD = document.getElementById('player2HealCD');
        
        // 技能消耗显示
        const player1AttackCost = document.getElementById('player1AttackCost');
        const player1HealCost = document.getElementById('player1HealCost');
        const player2AttackCost = document.getElementById('player2AttackCost');
        const player2HealCost = document.getElementById('player2HealCost');

        // 设置Canvas尺寸
        function resizeCanvas() {
            const gameArea = document.querySelector('.game-area');
            canvas.width = gameArea.clientWidth;
            canvas.height = gameArea.clientHeight;
        }

        // 全屏切换功能
        function toggleFullscreen() {
            const btn = document.getElementById('fullscreenBtn');
            const body = document.body;

            if (!document.fullscreenElement) {
                // 进入全屏
                body.requestFullscreen().catch(err => {
                    console.log('全屏模式启动失败:', err.message);
                });
            } else {
                // 退出全屏
                document.exitFullscreen();
            }
        }

        // 监听全屏状态变化
        document.addEventListener('fullscreenchange', () => {
            const body = document.body;
            const btn = document.getElementById('fullscreenBtn');

            if (document.fullscreenElement) {
                body.classList.add('fullscreen-mode');
                btn.textContent = '退出全屏';
                btn.classList.add('active');
            } else {
                body.classList.remove('fullscreen-mode');
                btn.textContent = '全屏模式';
                btn.classList.remove('active');
            }

            // 调整Canvas尺寸
            setTimeout(resizeCanvas, 100);
        });

        // 全屏按钮事件
        document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);

        // 格式化时间
        function formatTime(time) {
            const hours = Math.floor(time / 3600000);
            const minutes = Math.floor((time % 3600000) / 60000);
            const seconds = Math.floor((time % 60000) / 1000);
            
            if (hours > 0) {
                return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            } else {
                return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }

        // 格式化日期时间
        function formatDateTime(date) {
            const year = date.getFullYear();
            const month = (date.getMonth() + 1).toString().padStart(2, '0');
            const day = date.getDate().toString().padStart(2, '0');
            const hours = date.getHours().toString().padStart(2, '0');
            const minutes = date.getMinutes().toString().padStart(2, '0');
            const seconds = date.getSeconds().toString().padStart(2, '0');
            
            return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
        }

        // 更新时间显示
        function updateTimeDisplay() {
            if (gameState.gameStartTime) {
                let duration;
                
                // 如果正在选择觉醒buff，游戏时间暂停在120秒
                if (gameState.gamePauseStartTime) {
                    duration = GAME_CONFIG.PHASE_6_TIME; // 固定在120秒
                } else {
                    const now = Date.now();
                    duration = now - gameState.gameStartTime;
                }
                
                gameState.gameDuration = duration;
                
                // 更新显示
                gameDurationElement.textContent = formatTime(duration);
                
                // 检查并更新能量回复阶段
                updateEnergyRecoveryPhase(duration);
                
                // 检查并发放阶段奖励
                checkPhaseRewards(duration);
            }
        }

        // 更新能量回复阶段
        function updateEnergyRecoveryPhase(duration) {
            let newPhase = gameState.energyPhase;
            let newRecoveryRate = gameState.currentEnergyRecoveryRate;
            let phaseChanged = false;

            if (duration < GAME_CONFIG.PHASE_1_TIME) {
                // 0-20秒：2点/秒
                newPhase = 0;
                newRecoveryRate = 2;
            } else if (duration < GAME_CONFIG.PHASE_2_TIME) {
                // 20-40秒：5点/秒
                if (gameState.energyPhase !== 1) {
                    showMessage('能量回复提升至5点/秒！', '#ffcc00');
                }
                newPhase = 1;
                newRecoveryRate = 5;
            } else if (duration < GAME_CONFIG.FRENZY_MODE_TIME) {
                // 40-60秒：10点/秒
                if (gameState.energyPhase !== 2) {
                    showMessage('能量回复提升至10点/秒！', '#ff9900');
                    // 游戏进行到40秒时，双方获得护盾
                    grantShield();
                }
                newPhase = 2;
                newRecoveryRate = 10;
            } else if (duration < GAME_CONFIG.RANDOM_BUFF_TIME) {
                // 60-90秒：20点/秒 + 狂暴模式
                if (gameState.energyPhase !== 3) {
                    showMessage('能量回复提升至' + GAME_CONFIG.FRENZY_ENERGY_RECOVERY + '点/秒！', '#ff6600');
                    // 狂暴模式开启
                    activateFrenzyMode();
                }
                newPhase = 3;
                newRecoveryRate = GAME_CONFIG.FRENZY_ENERGY_RECOVERY;
            } else if (duration < GAME_CONFIG.PHASE_5_TIME) {
                // 90-120秒：25点/秒(180s模式) 或 30点/秒(120s模式) + 随机buff刷新
                if (gameState.energyPhase !== 4) {
                    showMessage('能量回复提升至' + GAME_CONFIG.PHASE_5_ENERGY_RECOVERY + '点/秒！', '#ff0000');
                    showMessage('随机buff已刷新！！！', '#ff00ff', 3000);
                    // 刷新随机buff - 两个玩家分别获得不同的随机buff
                    grantDifferentRandomBuffs();
                }
                newPhase = 4;
                newRecoveryRate = GAME_CONFIG.PHASE_5_ENERGY_RECOVERY;
            } else if ((GAME_MODE === '180' || GAME_MODE === '300') && !awakeningBuffState.modalShown && duration >= GAME_CONFIG.PHASE_6_TIME) {
                // 120秒时触发觉醒buff选择（180s和300s模式）
                awakeningBuffState.modalShown = true;
                // 暂停游戏
                gameState.gameActive = false;
                // 显示觉醒buff选择界面
                showAwakeningBuffModal();
                return;
            } else if (GAME_MODE === '180' && duration < GAME_CONFIG.MAX_GAME_TIME) {
                // 120-180秒：35点/秒（仅180s模式）
                if (gameState.energyPhase !== 5) {
                    showMessage('能量回复提升至' + GAME_CONFIG.PHASE_6_ENERGY_RECOVERY + '点/秒！', '#ff3300');
                    showMessage('决胜阶段已开始！！！', '#ff3300', 3000);
                }
                newPhase = 5;
                newRecoveryRate = GAME_CONFIG.PHASE_6_ENERGY_RECOVERY;
            } else if (GAME_MODE === '300' && duration < GAME_CONFIG.PHASE_7_TIME) {
                // 120-180秒：35点/秒（仅300s模式）
                if (gameState.energyPhase !== 5) {
                    showMessage('能量回复提升至' + GAME_CONFIG.PHASE_6_ENERGY_RECOVERY + '点/秒！', '#ff3300');
                    showMessage('觉醒阶段已开始！！！', '#ff3300', 3000);
                }
                newPhase = 5;
                newRecoveryRate = GAME_CONFIG.PHASE_6_ENERGY_RECOVERY;
            } else if (GAME_MODE === '300' && duration < GAME_CONFIG.MAX_GAME_TIME) {
                // 180-300秒：40点/秒（仅300s模式）
                if (gameState.energyPhase !== 6) {
                    showMessage('能量回复提升至' + GAME_CONFIG.PHASE_7_ENERGY_RECOVERY + '点/秒！', '#ff0000');
                    showMessage('最终阶段已开始！伤害+30%！', '#ff0000', 3000);
                    // 双方玩家伤害+30%
                    gameState.player1.buffData.finalPhaseDamageBoost = true;
                    gameState.player2.buffData.finalPhaseDamageBoost = true;
                }
                newPhase = 6;
                newRecoveryRate = GAME_CONFIG.PHASE_7_ENERGY_RECOVERY;
            } else if (duration >= GAME_CONFIG.MAX_GAME_TIME) {
                // 游戏时间结束
                endGameByTimeOut();
                return;
            }

            // 检查阶段是否变化
            if (newPhase !== gameState.energyPhase) {
                gameState.energyPhase = newPhase;
                gameState.currentEnergyRecoveryRate = newRecoveryRate;
                phaseChanged = true;
            }

            // 更新UI显示
            energyRecoveryRateElement.textContent = `${newRecoveryRate}点/秒`;

            // 根据阶段更新卡片样式
            if (newPhase >= 1) {
                energyRecoveryCard.classList.add('energy-recovery-display');
            }

            if (gameState.frenzyModeActive) {
                energyRecoveryCard.classList.add('frenzy-mode');
            }
        }

        // 阶段奖励计时器状态
        let phaseRewardState = {
            lastRewardTime: 0,
            currentRewardInterval: null
        };

        // 检查并发放阶段奖励
        function checkPhaseRewards(duration) {
            if (!gameState.gameActive) return;
            
            let rewardConfig = null;
            
            // 根据当前时间阶段确定奖励配置
            if (duration >= GAME_CONFIG.PHASE_2_TIME && duration < GAME_CONFIG.FRENZY_MODE_TIME) {
                // 40-60秒：每10秒奖励
                rewardConfig = {
                    interval: GAME_CONFIG.PHASE_3_REWARD_INTERVAL,
                    health: GAME_CONFIG.PHASE_3_HEALTH_REWARD,
                    energy: GAME_CONFIG.PHASE_3_ENERGY_REWARD,
                    shield: GAME_CONFIG.PHASE_3_SHIELD_REWARD
                };
            } else if (duration >= GAME_CONFIG.FRENZY_MODE_TIME && duration < GAME_CONFIG.RANDOM_BUFF_TIME) {
                // 60-90秒：每8秒奖励
                rewardConfig = {
                    interval: GAME_CONFIG.FRENZY_REWARD_INTERVAL,
                    health: GAME_CONFIG.FRENZY_HEALTH_REWARD,
                    energy: GAME_CONFIG.FRENZY_ENERGY_REWARD,
                    shield: GAME_CONFIG.FRENZY_SHIELD_REWARD
                };
            } else if (duration >= GAME_CONFIG.RANDOM_BUFF_TIME && duration < GAME_CONFIG.PHASE_5_TIME) {
                // 90-120秒：根据模式不同间隔不同
                rewardConfig = {
                    interval: GAME_CONFIG.PHASE_5_REWARD_INTERVAL,
                    health: GAME_CONFIG.PHASE_5_HEALTH_REWARD,
                    energy: GAME_CONFIG.PHASE_5_ENERGY_REWARD,
                    shield: GAME_CONFIG.PHASE_5_SHIELD_REWARD
                };
            } else if (GAME_MODE === '180' && duration >= GAME_CONFIG.PHASE_6_TIME && awakeningBuffState.player1Selected && awakeningBuffState.player2Selected) {
                // 120-180秒（仅180s模式，且双方已选择觉醒buff）：每5秒奖励
                rewardConfig = {
                    interval: GAME_CONFIG.PHASE_6_REWARD_INTERVAL,
                    health: GAME_CONFIG.PHASE_6_HEALTH_REWARD,
                    energy: GAME_CONFIG.PHASE_6_ENERGY_REWARD,
                    shield: GAME_CONFIG.PHASE_6_SHIELD_REWARD
                };
            } else if (GAME_MODE === '300' && duration >= GAME_CONFIG.PHASE_6_TIME && duration < GAME_CONFIG.PHASE_7_TIME && awakeningBuffState.player1Selected && awakeningBuffState.player2Selected) {
                // 120-180秒（仅300s模式，且双方已选择觉醒buff）：每6秒奖励
                rewardConfig = {
                    interval: GAME_CONFIG.PHASE_6_REWARD_INTERVAL,
                    health: GAME_CONFIG.PHASE_6_HEALTH_REWARD,
                    energy: GAME_CONFIG.PHASE_6_ENERGY_REWARD,
                    shield: GAME_CONFIG.PHASE_6_SHIELD_REWARD
                };
            } else if (GAME_MODE === '300' && duration >= GAME_CONFIG.PHASE_7_TIME) {
                // 180-300秒（仅300s模式）：每5秒奖励
                rewardConfig = {
                    interval: GAME_CONFIG.PHASE_7_REWARD_INTERVAL,
                    health: GAME_CONFIG.PHASE_7_HEALTH_REWARD,
                    energy: GAME_CONFIG.PHASE_7_ENERGY_REWARD,
                    shield: GAME_CONFIG.PHASE_7_SHIELD_REWARD
                };
            }
            
            // 如果有奖励配置且达到奖励时间
            if (rewardConfig && duration - phaseRewardState.lastRewardTime >= rewardConfig.interval) {
                grantPhaseReward(rewardConfig);
                phaseRewardState.lastRewardTime = duration;
            }
        }

        // 发放阶段奖励
        function grantPhaseReward(config) {
            // 玩家1奖励
            if (gameState.player1.isAlive) {
                gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + config.health);
                gameState.player1.energy = Math.min(gameState.player1.maxEnergy, gameState.player1.energy + config.energy);
                gameState.player1.shield = Math.min(GAME_CONFIG.MAX_SHIELD || 100, (gameState.player1.shield || 0) + config.shield);
            }
            
            // 玩家2奖励
            if (gameState.player2.isAlive) {
                gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + config.health);
                gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + config.energy);
                gameState.player2.shield = Math.min(GAME_CONFIG.MAX_SHIELD || 100, (gameState.player2.shield || 0) + config.shield);
            }
            
            // 显示奖励提示
            showMessage(`阶段奖励：+${config.health}生命 +${config.energy}能量 +${config.shield}护盾`, '#00ff00', 2000);
        }

        // 给玩家授予护盾
        function grantShield() {
            // 给玩家一授予护盾
            if (!gameState.player1.shield && Date.now() - gameState.player1.shieldBrokenTime > GAME_CONFIG.SHIELD_COOLDOWN) {
                gameState.player1.shield = GAME_CONFIG.MAX_SHIELD || 100;
                // 增加生命值
                gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + GAME_CONFIG.SHIELD_HEALTH_BONUS);
                showMessage('玩家一获得护盾！+50生命值', '#ffeb3b');
            }
            
            // 给玩家二授予护盾
            if (!gameState.player2.shield && Date.now() - gameState.player2.shieldBrokenTime > GAME_CONFIG.SHIELD_COOLDOWN) {
                gameState.player2.shield = GAME_CONFIG.MAX_SHIELD || 100;
                // 增加生命值
                gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + GAME_CONFIG.SHIELD_HEALTH_BONUS);
                showMessage('玩家二获得护盾！+50生命值', '#ffeb3b');
            }
        }

        // 随机buff系统
        const RANDOM_BUFFS = {
            damageBoost: {
                name: '增伤神力',
                description: '伤害增加40%',
                apply: function(player) {
                    player.randomBuffDamageMultiplier = 1.4; // 伤害增加40%
                },
                applyDamage: function(player, damage) {
                    return damage * (player.randomBuffDamageMultiplier || 1);
                }
            },
            healBoost: {
                name: '回复神力',
                description: '每0.5秒回复15点生命值',
                apply: function(player) {
                    // 初始化最后回血时间
                    player.lastHealFromBuffTime = Date.now();
                },
                update: function(player, currentTime) {
                    // 每0.5秒回复15点生命值
                    const elapsed = currentTime - player.lastHealFromBuffTime;
                    if (elapsed >= 500 && player.health < player.maxHealth) {
                        player.health = Math.min(player.maxHealth, player.health + 15);
                        player.lastHealFromBuffTime = currentTime;
                    }
                }
            },
            speedBoost: {
                name: '飞速神力',
                description: '移速增加120',
                apply: function(player) {
                    player.randomBuffSpeedAddition = 120; // 移速+120
                },
                applySpeed: function(player, speed) {
                    return speed + (player.randomBuffSpeedAddition || 0);
                }
            },
            attackSpeedBoost: {
                name: '攻速神力',
                description: '攻击CD减少40%',
                apply: function(player) {
                    player.randomBuffAttackCooldownMultiplier = 0.6; // 攻击CD减少40%
                }
            },
            damageReduction: {
                name: '免伤神力',
                description: '受到的伤害减少27%',
                apply: function(player) {
                    player.randomBuffDamageReduction = 0.27; // 受到伤害减少27%
                }
            },
            critBoost: {
                name: '暴击神力',
                description: '暴击率增加50%',
                apply: function(player) {
                    player.randomBuffCritRateBonus = 0.5; // 暴击率+50%
                }
            }
        };

        // 清除玩家的随机buff效果
        function clearRandomBuff(player) {
            player.randomBuff = null;
            player.randomBuffName = null; // 清除buff名称
            player.randomBuffDamageBonus = 0;
            player.randomBuffDamageMultiplier = 1;
            player.randomBuffSpeedMultiplier = 1;
            player.randomBuffSpeedAddition = 0;
            player.randomBuffAttackCooldownMultiplier = 1;
            player.randomBuffDamageReduction = 0;
            player.randomBuffCritRateBonus = 0;
            player.lastHealFromBuffTime = 0;
            player.randomBuffEndTime = 0;
        }

        // 给单个玩家授予随机buff（持续到游戏结束）
        function grantRandomBuff(player, playerName) {
            const buffTypes = Object.keys(RANDOM_BUFFS);
            const randomIndex = Math.floor(Math.random() * buffTypes.length);
            const buffType = buffTypes[randomIndex];
            const buff = RANDOM_BUFFS[buffType];

            // 清除之前的buff
            clearRandomBuff(player);

            // 应用新buff（持续到游戏结束，不设置结束时间）
            player.randomBuff = buffType;
            player.randomBuffEndTime = null; // 持续到游戏结束

            if (buff.apply) {
                buff.apply(player);
            }

            const playerDisplayName = playerName === 'player1' ? '玩家一' : '玩家二';
            showMessage(`${playerDisplayName}获得【${buff.name}】！${buff.description}`, '#ff00ff', 3000);
        }

        // 给两个玩家分别授予不同的随机buff
        function grantDifferentRandomBuffs() {
            const buffTypes = Object.keys(RANDOM_BUFFS);
            const buffCount = buffTypes.length;

            // 为玩家一随机选择一个buff
            const player1Index = Math.floor(Math.random() * buffCount);
            const player1BuffType = buffTypes[player1Index];

            // 为玩家二随机选择一个不同于玩家一的buff
            let player2Index = Math.floor(Math.random() * buffCount);
            while (player2Index === player1Index && buffCount > 1) {
                player2Index = Math.floor(Math.random() * buffCount);
            }
            const player2BuffType = buffTypes[player2Index];

            // 应用玩家一的buff
            applyRandomBuffToPlayer(gameState.player1, 'player1', player1BuffType);
            // 应用玩家二的buff
            applyRandomBuffToPlayer(gameState.player2, 'player2', player2BuffType);
        }

        // 应用指定的随机buff给玩家
        function applyRandomBuffToPlayer(player, playerName, buffType) {
            const buff = RANDOM_BUFFS[buffType];

            // 清除之前的buff
            clearRandomBuff(player);

            // 应用新buff
            player.randomBuff = buffType;
            player.randomBuffName = buff.name; // 设置buff名称用于显示
            player.randomBuffEndTime = null; // 持续到游戏结束

            if (buff.apply) {
                buff.apply(player);
            }

            const playerDisplayName = playerName === 'player1' ? '玩家一' : '玩家二';
            showMessage(`${playerDisplayName}获得【${buff.name}】！${buff.description}`, '#ff00ff', 3000);
        }

        // 更新随机buff效果
        function updateRandomBuffs(currentTime) {
            // 随机buff持续到游戏结束，不再自动清除

            // 更新玩家一的随机buff
            if (gameState.player1.randomBuff) {
                const buff = RANDOM_BUFFS[gameState.player1.randomBuff];
                if (buff && buff.update) {
                    buff.update(gameState.player1, currentTime);
                }
            }

            // 更新玩家二的随机buff
            if (gameState.player2.randomBuff) {
                const buff = RANDOM_BUFFS[gameState.player2.randomBuff];
                if (buff && buff.update) {
                    buff.update(gameState.player2, currentTime);
                }
            }

            // 更新保证不死觉醒buff的每0.6秒回复5点生命值
            const healInterval = 600;
            if (gameState.player1.buffData.guaranteedSurvivalHeal && gameState.player1.isAlive) {
                const elapsed = currentTime - (gameState.player1.buffData.lastGuaranteedSurvivalHealTime || currentTime);
                if (elapsed >= healInterval && gameState.player1.health < gameState.player1.maxHealth) {
                    gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + 5);
                    gameState.player1.buffData.lastGuaranteedSurvivalHealTime = currentTime;
                }
            }
            if (gameState.player2.buffData.guaranteedSurvivalHeal && gameState.player2.isAlive) {
                const elapsed = currentTime - (gameState.player2.buffData.lastGuaranteedSurvivalHealTime || currentTime);
                if (elapsed >= healInterval && gameState.player2.health < gameState.player2.maxHealth) {
                    gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + 5);
                    gameState.player2.buffData.lastGuaranteedSurvivalHealTime = currentTime;
                }
            }

            // 更新星之使者觉醒buff的每0.5秒回复10点生命值
            const starMessengerHealInterval = 500;
            if (gameState.player1.buffData.starMessengerHeal && gameState.player1.isAlive) {
                const elapsed = currentTime - (gameState.player1.buffData.lastStarMessengerHealTime || currentTime);
                if (elapsed >= starMessengerHealInterval && gameState.player1.health < gameState.player1.maxHealth) {
                    gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + 10);
                    gameState.player1.buffData.lastStarMessengerHealTime = currentTime;
                }
            }
            if (gameState.player2.buffData.starMessengerHeal && gameState.player2.isAlive) {
                const elapsed = currentTime - (gameState.player2.buffData.lastStarMessengerHealTime || currentTime);
                if (elapsed >= starMessengerHealInterval && gameState.player2.health < gameState.player2.maxHealth) {
                    gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + 10);
                    gameState.player2.buffData.lastStarMessengerHealTime = currentTime;
                }
            }
        }

        // 刷新护盾（检查CD）
        function updateShields() {
            const currentTime = Date.now();
            // 40s后(40-90s):护盾打破后10s刷新; 90s后(90-120s或180s):护盾打破后5s刷新
            const shieldCooldown = gameState.energyPhase >= 4 ? GAME_CONFIG.SHIELD_FRENZY_COOLDOWN : GAME_CONFIG.SHIELD_COOLDOWN;
            // 60s后(狂暴模式):护盾刷新回复50生命+50能量; 40-60s:只回复50生命
            const giveEnergyBonus = gameState.energyPhase >= 3;

            // 检查玩家一护盾刷新
            if (!gameState.player1.shield && gameState.player1.shieldBrokenTime > 0 &&
                currentTime - gameState.player1.shieldBrokenTime >= shieldCooldown) {
                gameState.player1.shield = GAME_CONFIG.MAX_SHIELD || 100;
                gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + GAME_CONFIG.SHIELD_HEALTH_BONUS);
                if (giveEnergyBonus) {
                    gameState.player1.energy = Math.min(gameState.player1.maxEnergy, gameState.player1.energy + GAME_CONFIG.SHIELD_ENERGY_BONUS);
                    showMessage('玩家一护盾刷新！+50生命值 +50能量值', '#ffeb3b');
                } else {
                    showMessage('玩家一护盾刷新！+50生命值', '#ffeb3b');
                }
            }

            // 检查玩家二护盾刷新
            if (!gameState.player2.shield && gameState.player2.shieldBrokenTime > 0 &&
                currentTime - gameState.player2.shieldBrokenTime >= shieldCooldown) {
                gameState.player2.shield = GAME_CONFIG.MAX_SHIELD || 100;
                gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + GAME_CONFIG.SHIELD_HEALTH_BONUS);
                if (giveEnergyBonus) {
                    gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + GAME_CONFIG.SHIELD_ENERGY_BONUS);
                    showMessage('玩家二护盾刷新！+50生命值 +50能量值', '#ffeb3b');
                } else {
                    showMessage('玩家二护盾刷新！+50生命值', '#ffeb3b');
                }
            }
        }

        // 更新毒区状态
        function updatePoisonZones(currentTime) {
            // 移除过期的毒区
            gameState.poisonZones = gameState.poisonZones.filter(zone => {
                const elapsed = currentTime - zone.startTime;
                return elapsed < zone.duration;
            });

            // 处理毒区的伤害和回复
            gameState.poisonZones.forEach(zone => {
                const targetPlayer = zone.owner === 'player1' ? gameState.player2 : gameState.player1;
                const ownerPlayer = zone.owner === 'player1' ? gameState.player1 : gameState.player2;

                // 检查敌方玩家是否在毒区内
                const enemyInZone = targetPlayer.x >= zone.x && targetPlayer.x <= zone.x + zone.width &&
                                   targetPlayer.y >= zone.y && targetPlayer.y <= zone.y + zone.height;

                // 检查自己是否在毒区内
                const selfInZone = ownerPlayer.x >= zone.x && ownerPlayer.x <= zone.x + zone.width &&
                                  ownerPlayer.y >= zone.y && ownerPlayer.y <= zone.y + zone.height;

                const elapsed = currentTime - zone.startTime;
                const currentSecond = Math.floor(elapsed / 1000);
                const lastSecond = zone.lastDamageTime[targetPlayer.color] || -1;

                // 每秒对毒区内敌人造成伤害
                if (enemyInZone && currentSecond !== lastSecond) {
                    zone.lastDamageTime[targetPlayer.color] = currentSecond;

                    // 对敌方造成伤害
                    if (targetPlayer.isAlive && targetPlayer.health > 0) {
                        let damageReduction = 0;
                        if (targetPlayer.buffData.ironfist) {
                            const hitThreshold = targetPlayer.buffData.ironFistHitThreshold || 4;
                            const hitsTaken = targetPlayer.buffData.ironFistHitsTaken || 0;
                            if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                damageReduction += (targetPlayer.buffData.punchDamageReduction || 0.5);
                            }
                            targetPlayer.buffData.ironFistHitsTaken = hitsTaken + 1;
                        }
                        const actualDamage = Math.min(zone.damagePerSecond * (1 - damageReduction), targetPlayer.health);
                        targetPlayer.health = Math.max(0, targetPlayer.health - actualDamage);
                        ownerPlayer.totalDamageDealt += actualDamage;

                        // 显示伤害效果
                        gameState.healEffects.push({
                            x: targetPlayer.x,
                            y: targetPlayer.y,
                            radius: PLAYER_SIZE * 2,
                            color: '#9b59b6',
                            startTime: currentTime,
                            duration: 1000
                        });
                    }
                }

                // 每秒对毒区内自己回复生命值
                if (selfInZone && currentSecond !== lastSecond) {
                    if (ownerPlayer.isAlive && ownerPlayer.health < ownerPlayer.maxHealth) {
                        const actualHealAmount = Math.min(zone.healPerSecond, ownerPlayer.maxHealth - ownerPlayer.health);
                        ownerPlayer.health = Math.min(ownerPlayer.maxHealth, ownerPlayer.health + actualHealAmount);
                        ownerPlayer.totalHealed += actualHealAmount;
                    }
                }
            });
        }

        // 更新阿弥陀佛光圈状态
        function updateAmitabhaCircles(currentTime) {
            // 移除过期的光圈
            gameState.amitabhaCircles = gameState.amitabhaCircles.filter(circle => {
                const elapsed = currentTime - circle.startTime;
                return elapsed < circle.duration;
            });

            gameState.amitabhaCircles.forEach(circle => {
                const ownerPlayer = circle.owner === 'player1' ? gameState.player1 : gameState.player2;
                const targetPlayer = circle.owner === 'player1' ? gameState.player2 : gameState.player1;

                // 计算目标是否在光圈范围内
                const dx = targetPlayer.x - circle.x;
                const dy = targetPlayer.y - circle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                // 检查目标是否在光圈内且未被该光圈伤害过
                if (distance <= circle.radius && targetPlayer.isAlive && !circle.hitTargets.has(targetPlayer.color)) {
                    // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                    let damageReduction = 0;
                    const defense = targetPlayer.buffData.defense || 0;

                    if (targetPlayer.buffData.ironfist) {
                        const hitThreshold = targetPlayer.buffData.ironFistHitThreshold || 4;
                        const hitsTaken = targetPlayer.buffData.ironFistHitsTaken || 0;
                        if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                            damageReduction += (targetPlayer.buffData.punchDamageReduction || 0.5);
                        }
                        targetPlayer.buffData.ironFistHitsTaken = hitsTaken + 1;
                    }
                    damageReduction += (targetPlayer.buffData.damageReduction || 0);
                    damageReduction += (targetPlayer.randomBuffDamageReduction || 0);

                    // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                    let baseDamage = Math.max(0, (circle.damage - defense) * (1 - damageReduction));

                    // 检查目标是否有护盾（护盾吸收）- 再扣除护盾值
                    if (targetPlayer.shield > 0) {
                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResult = applyShieldAbsorption(targetPlayer, baseDamage);
                        baseDamage = shieldResult.healthDamage;

                        if (shieldResult.shieldDamage > 0) {
                            // 显示护盾抵挡效果（白色浮动数字）
                            showFloatingNumber(targetPlayer.x, targetPlayer.y, `护盾吸收${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                            gameState.healEffects.push({
                                x: targetPlayer.x,
                                y: targetPlayer.y,
                                radius: PLAYER_SIZE * 2,
                                color: '#00FF00',
                                startTime: currentTime,
                                duration: 1000
                            });
                        }

                        // 标记该目标已被此光圈伤害
                        circle.hitTargets.add(targetPlayer.color);

                        if (baseDamage > 0) {
                            targetPlayer.health = Math.max(0, targetPlayer.health - baseDamage);
                            ownerPlayer.totalDamageDealt += baseDamage;
                            showFloatingNumber(targetPlayer.x, targetPlayer.y, `-${Math.round(baseDamage)}`, '#FF0000', 'left');
                        }
                    } else {
                        // 检查目标是否是金盾战神防御形态且长按攻击键
                        let isGoldshieldDefenseHolding = false;
                        if (targetPlayer.buffData.goldshield && targetPlayer.form === 'defense') {
                            if (targetPlayer === gameState.player1) {
                                isGoldshieldDefenseHolding = gameState.keysPressed.has('KeyF');
                            } else {
                                isGoldshieldDefenseHolding = gameState.keysPressed.has('KeyN');
                            }
                        }

                        // 金盾战神防御形态反弹阿弥陀佛：受到0.4倍伤害，反弹1倍伤害
                        if (isGoldshieldDefenseHolding) {
                            // 计算基础伤害（包括防御力和免伤率）
                            const defense = targetPlayer.buffData.defenseDefense || 10;
                            let damageReduction = 0;
                            damageReduction += (targetPlayer.buffData.damageReduction || 0);
                            damageReduction += (targetPlayer.randomBuffDamageReduction || 0);

                            // 自身只受到0.4倍伤害
                            let reducedDamage = Math.max(0, (circle.damage * 0.4 - defense) * (1 - damageReduction));
                            reducedDamage = Math.min(reducedDamage, targetPlayer.health);
                            targetPlayer.health = Math.max(0, targetPlayer.health - reducedDamage);
                            ownerPlayer.totalDamageDealt += reducedDamage;

                            // 反弹1倍伤害给阿弥陀佛使用者（也需要计算防御和免伤）
                            const reflectDefense = ownerPlayer.buffData.defense || 0;
                            let reflectDamageReduction = 0;
                            reflectDamageReduction += (ownerPlayer.buffData.damageReduction || 0);
                            reflectDamageReduction += (ownerPlayer.randomBuffDamageReduction || 0);
                            let reflectDamage = Math.max(0, (circle.damage - reflectDefense) * (1 - reflectDamageReduction));
                            reflectDamage = Math.min(reflectDamage, ownerPlayer.health);
                            ownerPlayer.health = Math.max(0, ownerPlayer.health - reflectDamage);

                            // 标记该目标已被此光圈伤害
                            circle.hitTargets.add(targetPlayer.color);

                            // 显示红色伤害数字在目标位置
                            showFloatingNumber(targetPlayer.x, targetPlayer.y, `-${Math.round(reducedDamage)}`, '#FF0000', 'left');
                            // 显示反弹伤害数字在owner位置
                            showFloatingNumber(ownerPlayer.x, ownerPlayer.y, `-${Math.round(reflectDamage)}`, '#FF0000', 'left');
                        } else {
                            // 造成伤害（一次伤害）
                            let damageReduction = 0;
                            const defense = targetPlayer.buffData.defense || 0;

                            if (targetPlayer.buffData.ironfist) {
                                const hitThreshold = targetPlayer.buffData.ironFistHitThreshold || 4;
                                const hitsTaken = targetPlayer.buffData.ironFistHitsTaken || 0;
                                if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                    damageReduction += (targetPlayer.buffData.punchDamageReduction || 0.5);
                                }
                                targetPlayer.buffData.ironFistHitsTaken = hitsTaken + 1;
                            }
                            damageReduction += (targetPlayer.buffData.damageReduction || 0);
                            damageReduction += (targetPlayer.randomBuffDamageReduction || 0);

                            // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                            let actualDamage = Math.max(0, (circle.damage - defense) * (1 - damageReduction));
                            actualDamage = Math.min(actualDamage, targetPlayer.health);
                            targetPlayer.health = Math.max(0, targetPlayer.health - actualDamage);
                            ownerPlayer.totalDamageDealt += actualDamage;

                            // 标记该目标已被此光圈伤害
                            circle.hitTargets.add(targetPlayer.color);

                            // 显示红色伤害数字在目标位置
                            showFloatingNumber(targetPlayer.x, targetPlayer.y, `-${Math.round(actualDamage)}`, '#FF0000', 'left');
                        }
                    }
                }
            });
        }

        // 绘制毒区
        function drawPoisonZone(x, y, width, height, color, progress) {
            const opacity = 1 - progress * 0.3; // 毒区逐渐变淡但不会完全消失

            ctx.save();
            ctx.globalAlpha = opacity * 0.5;
            ctx.fillStyle = color;
            ctx.fillRect(x, y, width, height);

            // 绘制毒区边框
            ctx.globalAlpha = opacity * 0.8;
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, width, height);

            // 绘制毒区内部效果（斑点）- 使用固定位置避免闪烁
            ctx.globalAlpha = opacity * 0.3;
            const seed = Math.floor(x * 1000 + y * 100); // 基于位置生成种子
            for (let i = 0; i < 10; i++) {
                // 使用简单的伪随机数生成器
                const pseudoRandom = Math.sin(seed * (i + 1) * 12.9898) * 43758.5453;
                const normalizedRandom = pseudoRandom - Math.floor(pseudoRandom);
                const dotX = x + normalizedRandom * width;
                const dotY = y + normalizedRandom * height;
                ctx.beginPath();
                ctx.arc(dotX, dotY, 3 + Math.abs(Math.sin(i * 0.5) * 3), 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.restore();
        }


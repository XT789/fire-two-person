        // 结束游戏并自动重启
        function endGame(message) {
            gameState.gameActive = false;
            gameState.gameEnded = true;

            // 延迟1秒后显示结算界面
            setTimeout(() => {
                showResultModal(message);
            }, 1000);
        }

        // 游戏时间结束
        function endGameByTimeOut() {
            gameState.gameActive = false;
            gameState.gameEnded = true;

            // 判断双方血量,血量高者获胜
            if (gameState.player1.health > gameState.player2.health) {
                endGame('玩家一获胜！时间结束,血量更高！');
            } else if (gameState.player2.health > gameState.player1.health) {
                endGame('玩家二获胜！时间结束,血量更高！');
            } else {
                endGame('平局！双方血量相同！');
            }
        }

        // 显示结算界面
        function showResultModal(winnerMessage) {
            const modal = document.getElementById('resultModal');
            const winnerElement = document.getElementById('resultWinner');
            const player1HealthElement = document.getElementById('resultPlayer1Health');
            const player1DamageElement = document.getElementById('resultPlayer1Damage');
            const player1HealElement = document.getElementById('resultPlayer1Heal');
            const player1ScoreElement = document.getElementById('resultPlayer1Score');
            const player2HealthElement = document.getElementById('resultPlayer2Health');
            const player2DamageElement = document.getElementById('resultPlayer2Damage');
            const player2HealElement = document.getElementById('resultPlayer2Heal');
            const player2ScoreElement = document.getElementById('resultPlayer2Score');
            const durationElement = document.getElementById('resultDuration');

            // 设置获胜方信息
            winnerElement.textContent = winnerMessage;

            // 设置统计数据
            player1HealthElement.textContent = Math.floor(gameState.player1.health);
            player1DamageElement.textContent = Math.floor(gameState.player1.totalDamageDealt);
            player1HealElement.textContent = Math.floor(gameState.player1.totalHealed);
            player2HealthElement.textContent = Math.floor(gameState.player2.health);
            player2DamageElement.textContent = Math.floor(gameState.player2.totalDamageDealt);
            player2HealElement.textContent = Math.floor(gameState.player2.totalHealed);

            // 计算评分: (总伤害*0.6 + 总回血量*0.4) / 100
            const player1Score = (gameState.player1.totalDamageDealt * 0.6 + gameState.player1.totalHealed * 0.4) / 100;
            const player2Score = (gameState.player2.totalDamageDealt * 0.6 + gameState.player2.totalHealed * 0.4) / 100;

            player1ScoreElement.textContent = player1Score.toFixed(2);
            player2ScoreElement.textContent = player2Score.toFixed(2);

            // 设置游戏时长
            const duration = formatTime(gameState.gameDuration);
            durationElement.textContent = duration;

            // 显示结算界面
            modal.classList.add('show');
        }

        // 重置游戏到菜单状态
        function resetGameToMenu() {
            // 显示header、游戏模式选择界面和BUFF选择界面
            document.querySelector('.header').style.display = 'block';
            document.getElementById('gameModeSelect').style.display = 'block';
            document.getElementById('gameModeTimeline').style.display = 'block';
            document.getElementById('buffIntroContainer').style.display = 'block';
            document.querySelector('.buff-selection').style.display = 'grid';
            document.getElementById('versionHistory').style.display = 'block';
            document.getElementById('playerBaseStats').style.display = 'block';
            startGameBtn.style.display = 'none';

            // 隐藏游戏界面和时间显示
            document.getElementById('timeDisplay').style.display = 'none';
            document.querySelector('.game-stats').style.display = 'none';
            document.querySelector('.game-area-wrapper').style.display = 'none';
            document.querySelector('.controls-section').style.display = 'none';
            document.querySelector('.game-info').style.display = 'none';

            // 重置BUFF选择状态
            document.querySelectorAll('.buff-option').forEach(option => {
                option.classList.remove('selected');
            });

            // 重置游戏状态
            resetGameState();

            showMessage('请选择BUFF开始新游戏！', '#00ff00');
        }

        // 重置游戏状态（用于再来一局）
        function resetGame() {
            // 重置游戏状态但保留BUFF选择
            resetGameState();

            // 直接开始游戏（使用之前选择的BUFF）
            if (savedBuffSelection.player1Buff && savedBuffSelection.player2Buff) {
                gameState.player1.buff = savedBuffSelection.player1Buff;
                gameState.player2.buff = savedBuffSelection.player2Buff;
                gameState.buffsSelected.player1 = true;
                gameState.buffsSelected.player2 = true;
                startGame();
            }
        }

        // 重置游戏状态的核心函数
        function resetGameState() {
            // 重置玩家状态
            gameState.player1.x = 150;
            gameState.player1.y = 250;
            gameState.player1.health = INITIAL_VALUES.health;
            gameState.player1.maxHealth = INITIAL_VALUES.maxHealth;
            gameState.player1.energy = INITIAL_VALUES.energy;
            gameState.player1.maxEnergy = INITIAL_VALUES.maxEnergy;
            gameState.player1.direction = 1;
            gameState.player1.isAlive = true;
            gameState.player1.lastAttackTime = 0;
            gameState.player1.lastHealTime = 0;
            gameState.player1.buff = null;
            gameState.player1.buffData = {};
            gameState.player1.shield = false;
            gameState.player1.shieldBrokenTime = 0;
            gameState.player1.laserSwordActive = false;
            gameState.player1.laserSwordStartTime = 0;
            gameState.player1.laserSwordHitPlayers.clear();
            gameState.player1.totalDamageDealt = 0;
            gameState.player1.totalHealed = 0;
            gameState.player1.randomBuff = null;
            gameState.player1.randomBuffDamageBonus = 0;
            gameState.player1.randomBuffDamageMultiplier = 1;
            gameState.player1.randomBuffSpeedMultiplier = 1;
            gameState.player1.randomBuffSpeedAddition = 0;
            gameState.player1.randomBuffAttackCooldownMultiplier = 1;
            gameState.player1.randomBuffDamageReduction = 0;
            gameState.player1.randomBuffCritRateBonus = 0;
            gameState.player1.randomBuffEndTime = 0;

            gameState.player2.x = canvas.width - 150;
            gameState.player2.y = 250;
            gameState.player2.health = INITIAL_VALUES.health;
            gameState.player2.maxHealth = INITIAL_VALUES.maxHealth;
            gameState.player2.energy = INITIAL_VALUES.energy;
            gameState.player2.maxEnergy = INITIAL_VALUES.maxEnergy;
            gameState.player2.direction = -1;
            gameState.player2.isAlive = true;
            gameState.player2.lastAttackTime = 0;
            gameState.player2.lastHealTime = 0;
            gameState.player2.buff = null;
            gameState.player2.buffData = {};
            gameState.player2.shield = false;
            gameState.player2.shieldBrokenTime = 0;
            gameState.player2.laserSwordActive = false;
            gameState.player2.laserSwordStartTime = 0;
            gameState.player2.laserSwordHitPlayers.clear();
            gameState.player2.totalDamageDealt = 0;
            gameState.player2.totalHealed = 0;
            gameState.player2.randomBuff = null;
            gameState.player2.randomBuffDamageBonus = 0;
            gameState.player2.randomBuffDamageMultiplier = 1;
            gameState.player2.randomBuffSpeedMultiplier = 1;
            gameState.player2.randomBuffSpeedAddition = 0;
            gameState.player2.randomBuffAttackCooldownMultiplier = 1;
            gameState.player2.randomBuffDamageReduction = 0;
            gameState.player2.randomBuffCritRateBonus = 0;
            gameState.player2.randomBuffEndTime = 0;

            gameState.gameActive = false;
            gameState.gameEnded = false;
            gameState.projectiles = [];
            gameState.healEffects = [];
            gameState.ironFistEffects = [];
            gameState.keysPressed.clear();
            gameState.buffsSelected = { player1: false, player2: false };
            gameState.gameStartTime = null;
            gameState.gameDuration = 0;
            gameState.energyPhase = 0;
            gameState.currentEnergyRecoveryRate = 2;
            gameState.frenzyModeActive = false;

            // 重置BUFF指示器
            player1BuffIndicator.textContent = '';
            player2BuffIndicator.textContent = '';

            // 重置时间显示
            gameStartTimeElement.textContent = '--:--:--';
            gameDurationElement.textContent = '00:00';
            energyRecoveryRateElement.textContent = '2点/秒';

            // 重置样式类
            energyRecoveryCard.classList.remove('energy-recovery-display', 'frenzy-mode');
            gameAreaWrapper.classList.remove('frenzy-active');
            frenzyOverlay.classList.remove('active');

            // 重置觉醒buff选择状态（修复：确保每局游戏开始时modalShown为false）
            awakeningBuffState.modalShown = false;
            awakeningBuffState.player1Selected = null;
            awakeningBuffState.player2Selected = null;
        }

        // BUFF选择事件
        document.querySelectorAll('.buff-option').forEach(option => {
            option.addEventListener('click', () => {
                const buffType = option.getAttribute('data-buff');
                const player = parseInt(option.getAttribute('data-player'));
                selectBuff(buffType, player);
            });
        });

        // 开始游戏按钮事件
        startGameBtn.addEventListener('click', startGame);

        // 游戏模式选择按钮事件
        document.querySelectorAll('.game-mode-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const mode = this.getAttribute('data-mode');
                GAME_MODE = mode;
                GAME_CONFIG = mode === '120' ? GAME_CONFIG_120 : (mode === '180' ? GAME_CONFIG_180 : GAME_CONFIG_300);

                // 更新按钮状态
                document.querySelectorAll('.game-mode-btn').forEach(b => b.classList.remove('active'));
                this.classList.add('active');

                // 更新游戏阶段信息显示（包括时间线内容）
                updateGamePhaseInfoDisplay();
            });
        });

        // 角色介绍界面标签页切换
        document.querySelectorAll('.buff-intro-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                const tabName = this.getAttribute('data-tab');

                // 更新标签状态
                document.querySelectorAll('.buff-intro-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');

                // 更新内容显示
                document.querySelectorAll('.buff-intro-content').forEach(content => content.classList.remove('active'));
                document.getElementById(tabName + 'BuffContent').classList.add('active');
            });
        });

        // 更新游戏阶段信息显示
        function updateGamePhaseInfoDisplay() {
            // 更新时间线内容
            const timelinePhase4Desc = document.getElementById('timelinePhase4Desc');
            const timelinePhase5Desc = document.getElementById('timelinePhase5Desc');
            const timelinePhase6Time = document.getElementById('timelinePhase6Time');
            const timelinePhase6Title = document.getElementById('timelinePhase6Title');
            const timelinePhase6Desc = document.getElementById('timelinePhase6Desc');
            const phase6Item = document.getElementById('phase6Item');
            const phase7Item = document.getElementById('phase7Item');
            
            if (GAME_MODE === '120') {
                // 标准模式时间线
                if (timelinePhase4Desc) {
                    timelinePhase4Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。';
                }
                if (timelinePhase5Desc) {
                    timelinePhase5Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">30点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每6秒获得50点生命值、50点能量值、50点护盾值。';
                }
                if (phase6Item) {
                    phase6Item.style.display = 'none';
                }
                if (phase7Item) {
                    phase7Item.style.display = 'none';
                }
            } else if (GAME_MODE === '180') {
                // 扩展模式时间线
                if (timelinePhase4Desc) {
                    timelinePhase4Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。';
                }
                if (timelinePhase5Desc) {
                    timelinePhase5Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">25点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每7秒获得50点生命值、50点能量值、50点护盾值。';
                }
                if (timelinePhase6Time) {
                    timelinePhase6Time.textContent = '120 - 180秒';
                }
                if (timelinePhase6Title) {
                    timelinePhase6Title.textContent = '决胜阶段';
                }
                if (timelinePhase6Desc) {
                    timelinePhase6Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">35点/秒</span>。<strong>觉醒BUFF</strong>选择！双方玩家每5秒获得70点生命值、50点能量值、70点护盾值。';
                }
                if (phase6Item) {
                    phase6Item.style.display = 'block';
                }
                if (phase7Item) {
                    phase7Item.style.display = 'none';
                }
            } else if (GAME_MODE === '300') {
                // 觉醒大乱斗模式时间线
                if (timelinePhase4Desc) {
                    timelinePhase4Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。';
                }
                if (timelinePhase5Desc) {
                    timelinePhase5Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">25点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每7秒获得50点生命值、50点能量值、50点护盾值。';
                }
                if (timelinePhase6Time) {
                    timelinePhase6Time.textContent = '120 - 180秒';
                }
                if (timelinePhase6Title) {
                    timelinePhase6Title.textContent = '觉醒阶段';
                }
                if (timelinePhase6Desc) {
                    timelinePhase6Desc.innerHTML = '能量回复速度提升至：<span class="timeline-highlight">35点/秒</span>。<strong>觉醒BUFF</strong>选择！双方玩家每6秒获得70点生命值、50点能量值、70点护盾值。';
                }
                if (phase6Item) {
                    phase6Item.style.display = 'block';
                }
                if (phase7Item) {
                    phase7Item.style.display = 'block';
                }
            }
            
            // 更新gamePhaseInfo显示
            const gamePhaseInfo = document.getElementById('gamePhaseInfo');
            if (GAME_MODE === '120') {
                gamePhaseInfo.innerHTML = `
                    <p><strong>游戏阶段（120秒标准模式）：</strong></p>
                    <p>• <strong>0-20秒：</strong>能量回复 <span class="phase-time">2点/秒</span></p>
                    <p>• <strong>20-40秒：</strong>能量回复 <span class="phase-time">5点/秒</span></p>
                    <p>• <strong>40-60秒：</strong>能量回复 <span class="phase-time">10点/秒</span>。双方玩家每10秒获得30点生命值、30点能量值、30点护盾值。</p>
                    <p>• <strong>60-90秒：</strong>能量回复 <span class="phase-time">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。</p>
                    <p>• <strong>90-120秒：</strong>能量回复 <span class="phase-time">30点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每6秒获得50点生命值、50点能量值、50点护盾值。</p>
                `;
            } else if (GAME_MODE === '180') {
                gamePhaseInfo.innerHTML = `
                    <p><strong>游戏阶段（180秒扩展模式）：</strong></p>
                    <p>• <strong>0-20秒：</strong>能量回复 <span class="phase-time">2点/秒</span></p>
                    <p>• <strong>20-40秒：</strong>能量回复 <span class="phase-time">5点/秒</span></p>
                    <p>• <strong>40-60秒：</strong>能量回复 <span class="phase-time">10点/秒</span>。双方玩家每10秒获得30点生命值、30点能量值、30点护盾值。</p>
                    <p>• <strong>60-90秒：</strong>能量回复 <span class="phase-time">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。</p>
                    <p>• <strong>90-120秒：</strong>能量回复 <span class="phase-time">25点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每7秒获得50点生命值、50点能量值、50点护盾值。</p>
                    <p>• <strong>120-180秒：</strong>能量回复 <span class="phase-time">35点/秒</span>。<strong>觉醒BUFF</strong>选择！双方玩家每5秒获得70点生命值、50点能量值、70点护盾值。</p>
                `;
            } else if (GAME_MODE === '300') {
                gamePhaseInfo.innerHTML = `
                    <p><strong>游戏阶段（300秒觉醒大乱斗模式）：</strong></p>
                    <p>• <strong>0-20秒：</strong>能量回复 <span class="phase-time">2点/秒</span></p>
                    <p>• <strong>20-40秒：</strong>能量回复 <span class="phase-time">5点/秒</span></p>
                    <p>• <strong>40-60秒：</strong>能量回复 <span class="phase-time">10点/秒</span>。双方玩家每10秒获得30点生命值、30点能量值、30点护盾值。</p>
                    <p>• <strong>60-90秒：</strong>能量回复 <span class="phase-time">20点/秒</span>。<strong>狂暴模式</strong>开启！双方玩家每8秒获得50点生命值、50点能量值、30点护盾值。</p>
                    <p>• <strong>90-120秒：</strong>能量回复 <span class="phase-time">25点/秒</span>。<strong>随机BUFF</strong>刷新！双方玩家每7秒获得50点生命值、50点能量值、50点护盾值。</p>
                    <p>• <strong>120-180秒：</strong>能量回复 <span class="phase-time">35点/秒</span>。<strong>觉醒BUFF</strong>选择！双方玩家每6秒获得70点生命值、50点能量值、70点护盾值。</p>
                    <p>• <strong>180-300秒：</strong>能量回复 <span class="phase-time">40点/秒</span>。双方玩家伤害+30%，每5秒获得70点生命值、50点能量值、100点护盾值。</p>
                `;
            }
        }

        // 结算界面按钮事件
        document.getElementById('resultRestartBtn').addEventListener('click', () => {
            // 隐藏结算界面
            document.getElementById('resultModal').classList.remove('show');
            // 重置游戏并开始
            resetGame();
        });

        document.getElementById('resultMenuBtn').addEventListener('click', () => {
            // 隐藏结算界面
            document.getElementById('resultModal').classList.remove('show');
            // 重置游戏到菜单状态
            resetGameToMenu();
        });

        // 键盘事件
        document.addEventListener('keydown', (event) => {
            const key = event.code;

            if ([
                'KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyE',
                'ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'KeyN', 'KeyM', 'KeyB',
                'KeyR'
            ].includes(key)) {
                event.preventDefault();
            }

            if (key === 'KeyR') {
                resetGame();
                return;
            }

            if (gameState.gameActive) {
                gameState.keysPressed.add(key);

                // 魅影骑士长矛切换
                if (key === 'KeyE' && gameState.player1.buffData.ghostknight) {
                    gameState.player1.spearType = gameState.player1.spearType === 'fire' ? 'ice' : 'fire';
                    gameState.player1.buffData.spearType = gameState.player1.spearType;
                }
                if (key === 'KeyB' && gameState.player2.buffData.ghostknight) {
                    gameState.player2.spearType = gameState.player2.spearType === 'fire' ? 'ice' : 'fire';
                    gameState.player2.buffData.spearType = gameState.player2.spearType;
                }

                // 金盾战神形态切换
                if (key === 'KeyE' && gameState.player1.buffData.goldshield) {
                    gameState.player1.form = gameState.player1.form === 'attack' ? 'defense' : 'attack';
                    gameState.player1.formSwitchTime = Date.now();
                }
                if (key === 'KeyB' && gameState.player2.buffData.goldshield) {
                    gameState.player2.form = gameState.player2.form === 'attack' ? 'defense' : 'attack';
                    gameState.player2.formSwitchTime = Date.now();
                }
                
                // 炸弹兵形态切换
                if (key === 'KeyE' && gameState.player1.buffData.bomber) {
                    gameState.player1.form = gameState.player1.form === 'throw' ? 'place' : 'throw';
                    gameState.player1.formSwitchTime = Date.now();
                }
                if (key === 'KeyB' && gameState.player2.buffData.bomber) {
                    gameState.player2.form = gameState.player2.form === 'throw' ? 'place' : 'throw';
                    gameState.player2.formSwitchTime = Date.now();
                }
            }
        });

        document.addEventListener('keyup', (event) => {
            if (gameState.gameActive) {
                gameState.keysPressed.delete(event.code);
            }
        });

        // 控制键点击效果
        document.querySelectorAll('.control-key, .action-key').forEach(key => {
            key.addEventListener('mousedown', () => {
                if (!gameState.gameActive) return;
                
                const keyCode = key.getAttribute('data-key');
                if (keyCode) {
                    gameState.keysPressed.add(keyCode);
                    key.style.transform = 'translateY(2px)';
                }
            });
            
            key.addEventListener('mouseup', () => {
                if (!gameState.gameActive) return;
                
                const keyCode = key.getAttribute('data-key');
                if (keyCode) {
                    gameState.keysPressed.delete(keyCode);
                    key.style.transform = 'translateY(0)';
                }
            });
            
            key.addEventListener('mouseleave', () => {
                if (!gameState.gameActive) return;
                
                const keyCode = key.getAttribute('data-key');
                if (keyCode) {
                    gameState.keysPressed.delete(keyCode);
                    key.style.transform = 'translateY(0)';
                }
            });
        });

        // 能量恢复
        setInterval(() => {
            if (gameState.gameActive) {
                // 使用当前阶段的能量回复速度
                const recoveryRate = gameState.currentEnergyRecoveryRate;
                
                if (gameState.player1.energy < gameState.player1.maxEnergy) {
                    gameState.player1.energy = Math.min(gameState.player1.maxEnergy, 
                                                      gameState.player1.energy + recoveryRate);
                }
                
                if (gameState.player2.energy < gameState.player2.maxEnergy) {
                    gameState.player2.energy = Math.min(gameState.player2.maxEnergy, 
                                                      gameState.player2.energy + recoveryRate);
                }
                
                updateUI();
            }
        }, 1000);

        // 保底机制检查函数
        function checkSafetyMechanism(player, opponent) {
            if (!player.buffData.safetyMechanism || !player.buffData.immortal) return;

            const currentTime = Date.now();
            const threshold = player.buffData.safetyMechanismThreshold || 100;
            const cooldown = player.buffData.safetyMechanismCooldown || 5000;

            // 检查是否触发保底机制（生命值低于阈值且不在冷却中）
            if (player.health <= threshold &&
                currentTime - (player.buffData.safetyMechanismLastTrigger || 0) >= cooldown &&
                !player.buffData.safetyMechanismActive) {

                // 触发保底机制
                player.buffData.safetyMechanismActive = true;
                player.buffData.safetyMechanismStartTime = currentTime;
                player.buffData.safetyMechanismLastTrigger = currentTime;
                player.buffData.safetyMechanismTriggered = true;

                // 立即回复80点能量
                player.energy = Math.min(player.maxEnergy, player.energy + 80);

                // 显示保底机制提示
                showSafetyMechanismModal(player.id);

                showMessage(`保底机制触发！回复80能量+免伤60%(3s)`, '#FFD700');
            }
        }

        // 炸弹附体（自爆）检查函数
        function checkSelfDestruct(player, opponent, currentTime) {
            const buffData = player.buffData;
            
            // 检查是否有自爆觉醒buff
            if (!buffData.selfDestruct) return;
            
            const threshold = buffData.selfDestructThreshold || 200;
            const cooldown = buffData.selfDestructCooldown || 8000;
            const duration = buffData.selfDestructDuration || 3000;
            const healAmount = buffData.selfDestructHealAmount || 20;
            const healInterval = buffData.selfDestructHealInterval || 500;
            const radius = buffData.selfDestructRadius || 300;
            const damageMultiplier = buffData.selfDestructDamageMultiplier || 0.7;
            const damageReduction = buffData.selfDestructDamageReduction || 0.4;
            const speedAddition = buffData.selfDestructSpeedAddition || 90;

            // 检查是否应该触发自爆（生命值低于阈值，不在冷却中，不在自爆状态）
            // 如果cd从结束后开始计时，则使用selfDestructEndTime计算cd
            const lastTime = buffData.selfDestructCooldownAfterEnd ? 
                (buffData.selfDestructEndTime || 0) : (buffData.selfDestructLastTrigger || 0);
                
            if (!buffData.selfDestructActive && 
                player.health <= threshold && 
                currentTime - lastTime >= cooldown &&
                player.energy > 0) {
                
                // 消耗全部能量触发自爆
                player.energy = 0;
                
                // 激活自爆状态
                buffData.selfDestructActive = true;
                buffData.selfDestructStartTime = currentTime;
                buffData.selfDestructLastTrigger = currentTime;
                buffData.selfDestructLastHealTime = currentTime;
                
                // 显示自爆提示
                showMessage(`${player === gameState.player1 ? '玩家一' : '玩家二'}进入自爆状态！3秒后爆炸！`, '#FF4444');
            }
            
            // 如果正在自爆状态中
            if (buffData.selfDestructActive) {
                const elapsed = currentTime - buffData.selfDestructStartTime;
                
                // 自爆状态期间：每0.5秒回复20点生命值
                if (currentTime - buffData.selfDestructLastHealTime >= healInterval) {
                    player.health = Math.min(player.maxHealth, player.health + healAmount);
                    buffData.selfDestructLastHealTime = currentTime;
                }
                
                // 检查是否自爆时间结束
                if (elapsed >= duration) {
                    // 爆炸！
                    gameState.explosionEffects.push({
                        x: player.x,
                        y: player.y,
                        maxRadius: radius,
                        color: player.color,
                        startTime: currentTime,
                        duration: 800
                    });
                    
                    // 计算伤害：当前生命值的70%
                    const damage = player.health * damageMultiplier;
                    
                    // 对范围内的敌人造成伤害
                    if (opponent.isAlive) {
                        const dx = opponent.x - player.x;
                        const dy = opponent.y - player.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        
                        if (distance <= radius) {
                            // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                            let damageReduction = 0;
                            const defense = opponent.buffData.defense || 0;
                            if (opponent.buffData.safetyMechanismActive) {
                                damageReduction += 0.6;
                            }
                            if (opponent.buffData.damageReduction) {
                                damageReduction += opponent.buffData.damageReduction;
                            }
                            damageReduction += (opponent.randomBuffDamageReduction || 0);
                            // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                            let baseDamage = Math.max(0, (damage - defense) * (1 - damageReduction));
                            
                            // 检查护盾（护盾吸收）- 再扣除护盾值
                            if (opponent.shield > 0) {
                                const shieldResultSelfDestruct = applyShieldAbsorption(opponent, baseDamage);
                                if (shieldResultSelfDestruct.shieldDamage > 0) {
                                    showFloatingNumber(opponent.x, opponent.y, `护盾吸收${Math.round(shieldResultSelfDestruct.shieldDamage)}`, '#FFFFFF', 'bottom');
                                    showMessage(`${opponent === gameState.player1 ? '玩家一' : '玩家二'}护盾被自爆打破！`, '#ffeb3b');
                                }
                                if (shieldResultSelfDestruct.healthDamage > 0) {
                                    opponent.health = Math.max(0, opponent.health - shieldResultSelfDestruct.healthDamage);
                                    player.totalDamageDealt += shieldResultSelfDestruct.healthDamage;
                                    showFloatingNumber(opponent.x, opponent.y, `-${Math.round(shieldResultSelfDestruct.healthDamage)}`, '#ff0000', 'left');
                                }
                            } else {
                                // 直接造成伤害（自爆伤害不享受增伤神力加成）
                                let actualDamage = damage;
                                let oppDamageReduction = 0;
                                const defense = opponent.buffData.defense || 0;
                                if (opponent.buffData.safetyMechanismActive) {
                                    oppDamageReduction += 0.6;
                                }
                                if (opponent.buffData.damageReduction) {
                                    oppDamageReduction += opponent.buffData.damageReduction;
                                }
                                oppDamageReduction += (opponent.randomBuffDamageReduction || 0);
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - oppDamageReduction));

                                opponent.health = Math.max(0, opponent.health - actualDamage);
                                player.totalDamageDealt += actualDamage;
                                showFloatingNumber(opponent.x, opponent.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left');
                            }
                        }
                    }
                    
                    // 自爆结束，玩家不死（只是消耗了所有能量并爆炸）
                    buffData.selfDestructActive = false;
                    // 记录自爆结束时间（用于计算cd）
                    buffData.selfDestructEndTime = currentTime;
                    showMessage(`${player === gameState.player1 ? '玩家一' : '玩家二'}自爆结束！`, '#FF4444');
                }
            }
        }

        // 检查明哲保身触发
        function checkWisdomSelfPreservation(player) {
            if (!player.buffData.wisdomSelfPreservation) return;

            const currentTime = Date.now();
            const threshold = player.buffData.wisdomThreshold || 120;
            const cooldown = player.buffData.wisdomCooldown || 6000;
            const duration = player.buffData.wisdomDuration || 2000;
            const energyCost = player.buffData.wisdomEnergyCost || 300;

            // 检查是否触发明哲保身（生命值低于阈值且不在冷却中，且有足够能量）
            if (player.health <= threshold &&
                currentTime - (player.buffData.wisdomLastTrigger || 0) >= cooldown &&
                !player.buffData.wisdomActive &&
                player.energy >= energyCost) {

                // 扣除300能量
                player.energy = Math.max(0, player.energy - energyCost);

                // 触发明哲保身
                player.buffData.wisdomActive = true;
                player.buffData.wisdomStartTime = currentTime;
                player.buffData.wisdomLastTrigger = currentTime;

                // 显示明哲保身提示
                showWisdomSelfPreservationModal(player.id);

                showMessage(`明哲保身触发！无敌2秒！`, '#FFD700');
            }

            // 检查明哲保身是否过期
            if (player.buffData.wisdomActive &&
                currentTime - player.buffData.wisdomStartTime >= duration) {
                player.buffData.wisdomActive = false;
            }
        }

        // 显示保底机制提示界面
        function showSafetyMechanismModal(playerId) {
            const modal = document.getElementById('safetyMechanismModal');
            if (!modal) return;

            modal.classList.add('show');

            // 2秒后自动隐藏
            setTimeout(() => {
                modal.classList.remove('show');
            }, 2000);
        }

        // 显示明哲保身提示界面
        function showWisdomSelfPreservationModal(playerId) {
            const modal = document.getElementById('wisdomSelfPreservationModal');
            if (!modal) return;

            modal.classList.add('show');

            // 2秒后自动隐藏
            setTimeout(() => {
                modal.classList.remove('show');
            }, 2000);
        }

        // 绘制金色翅膀
        function drawGoldenWings(x, y, direction, alpha = 1) {
            const currentTime = Date.now();
            const pulsePhase = (currentTime % 800) / 800; // 800ms循环
            const scale = 0.95 + Math.sin(pulsePhase * Math.PI * 2) * 0.05; // 脉动效果
            const glowIntensity = 20 + Math.sin(pulsePhase * Math.PI * 2) * 10; // 发光强度变化

            ctx.save();
            ctx.globalAlpha = alpha;

            const wingSize = PLAYER_SIZE * 1.8;
            const wingOffset = PLAYER_SIZE * 0.4;
            const centerX = x;
            const centerY = y - PLAYER_SIZE * 0.3;

            // 绘制翅膀光晕背景
            const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, wingSize * 1.5);
            gradient.addColorStop(0, `rgba(255, 215, 0, ${alpha * 0.3})`);
            gradient.addColorStop(0.5, `rgba(255, 193, 7, ${alpha * 0.15})`);
            gradient.addColorStop(1, 'rgba(255, 215, 0, 0)');

            ctx.beginPath();
            ctx.arc(centerX, centerY, wingSize * 1.5, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // 左翅膀（多层羽毛）
            drawWingFeathers(centerX, centerY, -1, wingSize, wingOffset, alpha, scale, glowIntensity);

            // 右翅膀（多层羽毛）
            drawWingFeathers(centerX, centerY, 1, wingSize, wingOffset, alpha, scale, glowIntensity);

            // 添加粒子效果（金色光点）
            const particleCount = 8;
            for (let i = 0; i < particleCount; i++) {
                const particleAngle = (i / particleCount) * Math.PI * 2 + pulsePhase * Math.PI;
                const particleRadius = wingSize * (1.2 + Math.sin(pulsePhase * Math.PI * 2 + i) * 0.1);
                const particleX = centerX + Math.cos(particleAngle) * particleRadius;
                const particleY = centerY + Math.sin(particleAngle) * particleRadius;
                const particleSize = 2 + Math.sin(pulsePhase * Math.PI * 2 + i * 0.5) * 1;

                ctx.beginPath();
                ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255, 215, 0, ${alpha * (0.5 + Math.sin(pulsePhase * Math.PI * 2 + i) * 0.3)})`;
                ctx.shadowColor = '#FFD700';
                ctx.shadowBlur = 15;
                ctx.fill();
            }

            ctx.restore();
        }

        // 绘制单侧翅膀的羽毛
        function drawWingFeathers(centerX, centerY, direction, wingSize, wingOffset, alpha, scale, glowIntensity) {
            const featherLayers = 3; // 羽毛层数

            for (let layer = 0; layer < featherLayers; layer++) {
                const layerScale = 1 - layer * 0.15;
                const layerAlpha = alpha * (1 - layer * 0.25);
                const layerOffsetX = direction * (wingOffset * 0.2 + layer * wingSize * 0.1);
                const layerOffsetY = -layer * wingSize * 0.05;

                const gradient = ctx.createLinearGradient(
                    centerX + direction * wingSize * 0.5,
                    centerY - wingSize * 0.8,
                    centerX + direction * wingSize * 1.2,
                    centerY + wingSize * 0.3
                );
                gradient.addColorStop(0, `rgba(255, 247, 157, ${layerAlpha})`);
                gradient.addColorStop(0.4, `rgba(255, 215, 0, ${layerAlpha})`);
                gradient.addColorStop(0.7, `rgba(255, 193, 7, ${layerAlpha})`);
                gradient.addColorStop(1, `rgba(255, 152, 0, ${layerAlpha * 0.6})`);

                ctx.strokeStyle = `rgba(255, 215, 0, ${layerAlpha})`;
                ctx.fillStyle = gradient;
                ctx.lineWidth = 2 * scale;

                // 绘制主羽毛
                for (let i = 0; i < 7; i++) {
                    const featherIndex = i - 3; // -3, -2, -1, 0, 1, 2, 3
                    const baseAngle = Math.PI / 2 - featherIndex * 0.15;
                    const waveOffset = Math.sin(Date.now() / 300 + i * 0.5) * 0.05;

                    const distanceFromCenter = wingSize * 0.4 + i * wingSize * 0.08;
                    const featherLength = wingSize * (0.4 + i * 0.06) * scale;
                    const featherWidth = wingSize * 0.15 * scale;

                    const startX = centerX + layerOffsetX + Math.cos(baseAngle + waveOffset) * distanceFromCenter * 0.3;
                    const startY = centerY + layerOffsetY + Math.sin(baseAngle + waveOffset) * distanceFromCenter * 0.3;

                    const endX = centerX + layerOffsetX + direction * featherLength;
                    const endY = centerY + layerOffsetY + featherIndex * wingSize * 0.06;

                    const tipX = endX + Math.cos(baseAngle + waveOffset) * featherWidth;
                    const tipY = endY + Math.sin(baseAngle + waveOffset) * featherWidth;

                    // 绘制羽毛形状（泪滴形）
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);

                    // 贝塞尔曲线绘制羽毛主体
                    const cp1x = startX + (endX - startX) * 0.3 - direction * featherWidth * 0.5;
                    const cp1y = startY + (endY - startY) * 0.3 - featherWidth * 0.3;
                    const cp2x = endX - direction * featherWidth * 0.3;
                    const cp2y = endY - featherWidth * 0.2;

                    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, tipX, tipY);
                    ctx.bezierCurveTo(cp2x, endY + featherWidth * 0.2, cp1x, endY + featherWidth * 0.3, startX, startY);

                    ctx.fill();
                    ctx.stroke();

                    // 绘制羽毛中线
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    ctx.lineTo(endX, endY);
                    ctx.strokeStyle = `rgba(255, 255, 255, ${layerAlpha * 0.4})`;
                    ctx.lineWidth = 1 * scale;
                    ctx.stroke();

                    // 发光效果
                    ctx.shadowColor = '#FFD700';
                    ctx.shadowBlur = glowIntensity;
                }
            }
        }

        // 初始化
        window.addEventListener('load', () => {
            resizeCanvas();
            window.addEventListener('resize', resizeCanvas);

            // 监听全屏退出按键（ESC）
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && document.fullscreenElement) {
                    // ESC键会自动退出全屏，这里不需要额外处理
                }
            });

            // 默认隐藏第6阶段（标准模式）
            const phase6Item = document.getElementById('phase6Item');
            if (phase6Item && GAME_MODE === '120') {
                phase6Item.style.display = 'none';
            }

            // 显示角色介绍界面
            const buffIntroContainer = document.getElementById('buffIntroContainer');
            if (buffIntroContainer) {
                buffIntroContainer.classList.add('active');
            }

            // 显示时间线界面
            const gameModeTimeline = document.getElementById('gameModeTimeline');
            if (gameModeTimeline) {
                gameModeTimeline.classList.add('active');
            }

            showMessage('请两位玩家选择BUFF！', '#00ff00');
        });

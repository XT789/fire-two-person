        // 更新玩家属性显示
        function updatePlayerAttributes() {
            const currentTime = Date.now();
            
            // 玩家一属性
            
            // 攻击伤害：考虑形态变化（金盾战神防御形态使用防御子弹伤害）+ 随机buff加成 + 最终阶段伤害加成
            let p1Damage = gameState.player1.buffData.attackDamage || INITIAL_VALUES.attackDamage;
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                p1Damage = gameState.player1.buffData.defenseBulletDamage || p1Damage;
            }
            // 随机buff伤害加成
            p1Damage *= gameState.player1.randomBuffDamageMultiplier || 1;
            p1Damage += gameState.player1.randomBuffDamageBonus || 0;
            // 最终阶段（180秒后）伤害+30%
            if (gameState.player1.buffData.finalPhaseDamageBoost) {
                p1Damage *= 1.3;
            }
            
            // 攻击CD：考虑形态变化（炸弹兵投掷/放置模式不同）+ 随机buff加成
            let p1AttackCooldown = gameState.player1.buffData.attackCooldown || INITIAL_VALUES.attackCooldown;
            if (gameState.player1.buffData.bomber && gameState.player1.form === 'place') {
                p1AttackCooldown = gameState.player1.buffData.placeAttackCooldown || 800;
            }
            // 随机buff攻击CD加成
            p1AttackCooldown *= gameState.player1.randomBuffAttackCooldownMultiplier || 1;
            
            // 计算攻击CD剩余时间
            let p1AttackCD = p1AttackCooldown / 1000;
            if (gameState.player1.lastAttackTime > 0) {
                const elapsed = (currentTime - gameState.player1.lastAttackTime) / 1000;
                // 如果还在CD中，显示剩余时间；否则显示完整CD时间
                if (elapsed < p1AttackCooldown / 1000) {
                    p1AttackCD = Math.max(0, p1AttackCooldown / 1000 - elapsed);
                }
            }
            
            // 回复CD：不应用攻击CD的随机buff加成（只受觉醒buff影响）
            let p1HealCooldown = gameState.player1.buffData.healCooldown || INITIAL_VALUES.healCooldown;
            
            // 计算回复CD剩余时间
            let p1HealCD = p1HealCooldown / 1000;
            if (gameState.player1.lastHealTime > 0) {
                const elapsed = (currentTime - gameState.player1.lastHealTime) / 1000;
                // 如果还在CD中，显示剩余时间；否则显示完整CD时间
                if (elapsed < p1HealCooldown / 1000) {
                    p1HealCD = Math.max(0, p1HealCooldown / 1000 - elapsed);
                }
            }
            
            // 暴击率：基础暴击率 + 随机buff加成
            let p1CritRate = (gameState.player1.buffData.critRate || 0) * 100;
            p1CritRate += (gameState.player1.randomBuffCritRateBonus || 0) * 100;
            
            // 防御力：考虑金盾战神防御形态 + 随机buff加成
            let p1Defense = gameState.player1.buffData.defense || 0;
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                p1Defense = gameState.player1.buffData.defenseDefense || 10;
            }
            
            // 免伤率：考虑金盾战神防御形态 + 随机buff加成 + 保底机制
            let p1DamageReduction = (gameState.player1.buffData.damageReduction || 0) * 100;
            p1DamageReduction += (gameState.player1.randomBuffDamageReduction || 0) * 100;
            // 金盾战神防御形态免伤20%
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                p1DamageReduction = 20 + (gameState.player1.randomBuffDamageReduction || 0) * 100;
            }
            // 不死战士保底机制免伤60%
            if (gameState.player1.buffData.safetyMechanism && gameState.player1.buffData.safetyMechanismActive) {
                p1DamageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6) * 100;
            }
            
            // 实时速度计算（考虑各种buff效果）
            let p1SpeedMultiplier = gameState.player1.buffData.speedMultiplier || 1;
            
            // 金盾战神防御形态
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                p1SpeedMultiplier = gameState.player1.buffData.defenseSpeedMultiplier || 0.9;
            }
            
            // 金盾战神攻击后加速
            if (gameState.player1.attackBoostActive && !(gameState.player1.buffData.goldshield && gameState.player1.form === 'defense')) {
                p1SpeedMultiplier = 1.8;
            }
            
            // 减速效果
            if (gameState.player1.slowEffects && gameState.player1.slowEffects.length > 0) {
                let totalSlowMultiplier = 1;
                gameState.player1.slowEffects.forEach(effect => {
                    totalSlowMultiplier *= (1 - effect.multiplier);
                });
                p1SpeedMultiplier *= totalSlowMultiplier;
            }
            
            let p1CurrentSpeed = Math.floor(300 * p1SpeedMultiplier);
            p1CurrentSpeed += gameState.player1.buffData.speedAddition || 0;
            p1CurrentSpeed += gameState.player1.randomBuffSpeedAddition || 0;
            
            // 回复后加速（不死战士）
            if (gameState.player1.buffData.healBoost && gameState.player1.buffData.healBoost.active) {
                p1CurrentSpeed += gameState.player1.buffData.healBoost.speedAddition || 0;
            }
            
            // 攻击后加速
            if (gameState.player1.buffData.attackBoost && gameState.player1.buffData.attackBoost.active) {
                if (gameState.player1.buffData.attackBoost.speedAddition !== undefined) {
                    p1CurrentSpeed += gameState.player1.buffData.attackBoost.speedAddition;
                }
            }
            
            player1AttackDamage.textContent = Math.floor(p1Damage);
            player1AttackCDVal.textContent = `${p1AttackCD.toFixed(1)}s`;
            player1HealCDVal.textContent = `${p1HealCD.toFixed(1)}s`;
            player1Speed.textContent = p1CurrentSpeed;
            player1CritRate.textContent = `${p1CritRate.toFixed(0)}%`;
            player1Defense.textContent = p1Defense;
            player1DamageReduction.textContent = `${p1DamageReduction.toFixed(0)}%`;
            
            // 玩家一属性箭头显示
            const p1BaseDamage = gameState.player1.buffData.attackDamage || INITIAL_VALUES.attackDamage;
            // 基础攻击CD：考虑炸弹兵放置模式
            let p1BaseAttackCD = (gameState.player1.buffData.attackCooldown || INITIAL_VALUES.attackCooldown) / 1000;
            if (gameState.player1.buffData.bomber && gameState.player1.form === 'place') {
                p1BaseAttackCD = (gameState.player1.buffData.placeAttackCooldown || 800) / 1000;
            }
            const p1BaseHealCD = (gameState.player1.buffData.healCooldown || INITIAL_VALUES.healCooldown) / 1000;
            const p1BaseSpeed = Math.floor(300 * (gameState.player1.buffData.speedMultiplier || 1));
            const p1BaseCritRate = (gameState.player1.buffData.critRate || 0) * 100;
            const p1BaseDefense = gameState.player1.buffData.defense || 0;
            const p1BaseDamageReduction = (gameState.player1.buffData.damageReduction || 0) * 100;
            
            // 判断是否正在攻击CD中（倒计时）
            const p1IsInAttackCD = gameState.player1.lastAttackTime > 0 && 
                (currentTime - gameState.player1.lastAttackTime) / 1000 < p1BaseAttackCD;
            // 判断是否正在回复CD中（倒计时）
            const p1IsInHealCD = gameState.player1.lastHealTime > 0 && 
                (currentTime - gameState.player1.lastHealTime) / 1000 < p1BaseHealCD;
            
            // 攻击伤害：越高越好
            updateArrow(player1AttackDamageArrow, p1Damage > p1BaseDamage, p1Damage < p1BaseDamage);
            // 攻击CD：越低越好（只有不在CD倒计时中时才显示箭头）
            if (!p1IsInAttackCD) {
                updateArrow(player1AttackCDArrow, p1AttackCD < p1BaseAttackCD, p1AttackCD > p1BaseAttackCD);
            } else {
                updateArrow(player1AttackCDArrow, false, false);
            }
            // 回复CD：越低越好（只有不在CD倒计时中时才显示箭头）
            if (!p1IsInHealCD) {
                updateArrow(player1HealCDArrow, p1HealCD < p1BaseHealCD, p1HealCD > p1BaseHealCD);
            } else {
                updateArrow(player1HealCDArrow, false, false);
            }
            // 移速：越高越好
            updateArrow(player1SpeedArrow, p1CurrentSpeed > p1BaseSpeed, p1CurrentSpeed < p1BaseSpeed);
            // 暴击率：越高越好
            updateArrow(player1CritRateArrow, p1CritRate > p1BaseCritRate, p1CritRate < p1BaseCritRate);
            // 防御力：越高越好
            updateArrow(player1DefenseArrow, p1Defense > p1BaseDefense, p1Defense < p1BaseDefense);
            // 免伤率：越高越好
            updateArrow(player1DamageReductionArrow, p1DamageReduction > p1BaseDamageReduction, p1DamageReduction < p1BaseDamageReduction);
            
            // 随机buff显示
            const p1RandomBuffName = gameState.player1.randomBuffName || '';
            player1RandomBuff.textContent = p1RandomBuffName;
            
            // 觉醒buff显示
            const p1AwakeningBuffName = gameState.player1.awakeningBuffName || '';
            player1AwakeningBuff.textContent = p1AwakeningBuffName;
            
            // 玩家二属性
            
            // 攻击伤害：考虑形态变化（金盾战神防御形态使用防御子弹伤害）+ 随机buff加成 + 最终阶段伤害加成
            let p2Damage = gameState.player2.buffData.attackDamage || INITIAL_VALUES.attackDamage;
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                p2Damage = gameState.player2.buffData.defenseBulletDamage || p2Damage;
            }
            // 随机buff伤害加成
            p2Damage *= gameState.player2.randomBuffDamageMultiplier || 1;
            p2Damage += gameState.player2.randomBuffDamageBonus || 0;
            // 最终阶段（180秒后）伤害+30%
            if (gameState.player2.buffData.finalPhaseDamageBoost) {
                p2Damage *= 1.3;
            }
            
            // 攻击CD：考虑形态变化（炸弹兵投掷/放置模式不同）+ 随机buff加成
            let p2AttackCooldown = gameState.player2.buffData.attackCooldown || INITIAL_VALUES.attackCooldown;
            if (gameState.player2.buffData.bomber && gameState.player2.form === 'place') {
                p2AttackCooldown = gameState.player2.buffData.placeAttackCooldown || 800;
            }
            // 随机buff攻击CD加成
            p2AttackCooldown *= gameState.player2.randomBuffAttackCooldownMultiplier || 1;
            
            // 计算攻击CD剩余时间
            let p2AttackCD = p2AttackCooldown / 1000;
            if (gameState.player2.lastAttackTime > 0) {
                const elapsed = (currentTime - gameState.player2.lastAttackTime) / 1000;
                // 如果还在CD中，显示剩余时间；否则显示完整CD时间
                if (elapsed < p2AttackCooldown / 1000) {
                    p2AttackCD = Math.max(0, p2AttackCooldown / 1000 - elapsed);
                }
            }
            
            // 回复CD：不应用攻击CD的随机buff加成（只受觉醒buff影响）
            let p2HealCooldown = gameState.player2.buffData.healCooldown || INITIAL_VALUES.healCooldown;
            
            // 计算回复CD剩余时间
            let p2HealCD = p2HealCooldown / 1000;
            if (gameState.player2.lastHealTime > 0) {
                const elapsed = (currentTime - gameState.player2.lastHealTime) / 1000;
                // 如果还在CD中，显示剩余时间；否则显示完整CD时间
                if (elapsed < p2HealCooldown / 1000) {
                    p2HealCD = Math.max(0, p2HealCooldown / 1000 - elapsed);
                }
            }
            
            // 暴击率：基础暴击率 + 随机buff加成
            let p2CritRate = (gameState.player2.buffData.critRate || 0) * 100;
            p2CritRate += (gameState.player2.randomBuffCritRateBonus || 0) * 100;
            
            // 防御力：考虑金盾战神防御形态 + 随机buff加成
            let p2Defense = gameState.player2.buffData.defense || 0;
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                p2Defense = gameState.player2.buffData.defenseDefense || 10;
            }
            
            // 免伤率：考虑金盾战神防御形态 + 随机buff加成 + 保底机制
            let p2DamageReduction = (gameState.player2.buffData.damageReduction || 0) * 100;
            p2DamageReduction += (gameState.player2.randomBuffDamageReduction || 0) * 100;
            // 金盾战神防御形态免伤20%
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                p2DamageReduction = 20 + (gameState.player2.randomBuffDamageReduction || 0) * 100;
            }
            // 不死战士保底机制免伤60%
            if (gameState.player2.buffData.safetyMechanism && gameState.player2.buffData.safetyMechanismActive) {
                p2DamageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6) * 100;
            }
            
            // 实时速度计算（考虑各种buff效果）
            let p2SpeedMultiplier = gameState.player2.buffData.speedMultiplier || 1;
            
            // 金盾战神防御形态
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                p2SpeedMultiplier = gameState.player2.buffData.defenseSpeedMultiplier || 0.9;
            }
            
            // 金盾战神攻击后加速
            if (gameState.player2.attackBoostActive && !(gameState.player2.buffData.goldshield && gameState.player2.form === 'defense')) {
                p2SpeedMultiplier = 1.8;
            }
            
            // 减速效果
            if (gameState.player2.slowEffects && gameState.player2.slowEffects.length > 0) {
                let totalSlowMultiplier = 1;
                gameState.player2.slowEffects.forEach(effect => {
                    totalSlowMultiplier *= (1 - effect.multiplier);
                });
                p2SpeedMultiplier *= totalSlowMultiplier;
            }
            
            let p2CurrentSpeed = Math.floor(300 * p2SpeedMultiplier);
            p2CurrentSpeed += gameState.player2.buffData.speedAddition || 0;
            p2CurrentSpeed += gameState.player2.randomBuffSpeedAddition || 0;
            
            // 回复后加速（不死战士）
            if (gameState.player2.buffData.healBoost && gameState.player2.buffData.healBoost.active) {
                p2CurrentSpeed += gameState.player2.buffData.healBoost.speedAddition || 0;
            }
            
            // 攻击后加速
            if (gameState.player2.buffData.attackBoost && gameState.player2.buffData.attackBoost.active) {
                if (gameState.player2.buffData.attackBoost.speedAddition !== undefined) {
                    p2CurrentSpeed += gameState.player2.buffData.attackBoost.speedAddition;
                }
            }
            
            player2AttackDamage.textContent = Math.floor(p2Damage);
            player2AttackCDVal.textContent = `${p2AttackCD.toFixed(1)}s`;
            player2HealCDVal.textContent = `${p2HealCD.toFixed(1)}s`;
            player2Speed.textContent = p2CurrentSpeed;
            player2CritRate.textContent = `${p2CritRate.toFixed(0)}%`;
            player2Defense.textContent = p2Defense;
            player2DamageReduction.textContent = `${p2DamageReduction.toFixed(0)}%`;
            
            // 玩家二属性箭头显示
            const p2BaseDamage = gameState.player2.buffData.attackDamage || INITIAL_VALUES.attackDamage;
            // 基础攻击CD：考虑炸弹兵放置模式
            let p2BaseAttackCD = (gameState.player2.buffData.attackCooldown || INITIAL_VALUES.attackCooldown) / 1000;
            if (gameState.player2.buffData.bomber && gameState.player2.form === 'place') {
                p2BaseAttackCD = (gameState.player2.buffData.placeAttackCooldown || 800) / 1000;
            }
            const p2BaseHealCD = (gameState.player2.buffData.healCooldown || INITIAL_VALUES.healCooldown) / 1000;
            const p2BaseSpeed = Math.floor(300 * (gameState.player2.buffData.speedMultiplier || 1));
            const p2BaseCritRate = (gameState.player2.buffData.critRate || 0) * 100;
            const p2BaseDefense = gameState.player2.buffData.defense || 0;
            const p2BaseDamageReduction = (gameState.player2.buffData.damageReduction || 0) * 100;
            
            // 判断是否正在攻击CD中（倒计时）
            const p2IsInAttackCD = gameState.player2.lastAttackTime > 0 && 
                (currentTime - gameState.player2.lastAttackTime) / 1000 < p2BaseAttackCD;
            // 判断是否正在回复CD中（倒计时）
            const p2IsInHealCD = gameState.player2.lastHealTime > 0 && 
                (currentTime - gameState.player2.lastHealTime) / 1000 < p2BaseHealCD;
            
            // 攻击伤害：越高越好
            updateArrow(player2AttackDamageArrow, p2Damage > p2BaseDamage, p2Damage < p2BaseDamage);
            // 攻击CD：越低越好（只有不在CD倒计时中时才显示箭头）
            if (!p2IsInAttackCD) {
                updateArrow(player2AttackCDArrow, p2AttackCD < p2BaseAttackCD, p2AttackCD > p2BaseAttackCD);
            } else {
                updateArrow(player2AttackCDArrow, false, false);
            }
            // 回复CD：越低越好（只有不在CD倒计时中时才显示箭头）
            if (!p2IsInHealCD) {
                updateArrow(player2HealCDArrow, p2HealCD < p2BaseHealCD, p2HealCD > p2BaseHealCD);
            } else {
                updateArrow(player2HealCDArrow, false, false);
            }
            // 移速：越高越好
            updateArrow(player2SpeedArrow, p2CurrentSpeed > p2BaseSpeed, p2CurrentSpeed < p2BaseSpeed);
            // 暴击率：越高越好
            updateArrow(player2CritRateArrow, p2CritRate > p2BaseCritRate, p2CritRate < p2BaseCritRate);
            // 防御力：越高越好
            updateArrow(player2DefenseArrow, p2Defense > p2BaseDefense, p2Defense < p2BaseDefense);
            // 免伤率：越高越好
            updateArrow(player2DamageReductionArrow, p2DamageReduction > p2BaseDamageReduction, p2DamageReduction < p2BaseDamageReduction);
            
            // 随机buff显示
            const p2RandomBuffName = gameState.player2.randomBuffName || '';
            player2RandomBuff.textContent = p2RandomBuffName;
            
            // 觉醒buff显示
            const p2AwakeningBuffName = gameState.player2.awakeningBuffName || '';
            player2AwakeningBuff.textContent = p2AwakeningBuffName;
        }
        
        // 更新箭头显示
        function updateArrow(arrowElement, isUp, isDown) {
            if (!arrowElement) return;
            
            if (isUp) {
                arrowElement.textContent = ' ↑';
                arrowElement.style.color = '#00ff00';
            } else if (isDown) {
                arrowElement.textContent = ' ↓';
                arrowElement.style.color = '#ff0000';
            } else {
                arrowElement.textContent = '';
            }
        }

        // 更新UI
        function updateUI() {
            // 更新玩家一状态
            const player1HealthPercent = (gameState.player1.health / gameState.player1.maxHealth) * 100;
            const player2HealthPercent = (gameState.player2.health / gameState.player2.maxHealth) * 100;
            
            player1HealthBar.style.width = `${player1HealthPercent}%`;
            player2HealthBar.style.width = `${player2HealthPercent}%`;
            
            player1HealthValue.textContent = Math.floor(gameState.player1.health);
            player2HealthValue.textContent = Math.floor(gameState.player2.health);
            
            // 更新能量
            const player1EnergyPercent = (gameState.player1.energy / gameState.player1.maxEnergy) * 100;
            const player2EnergyPercent = (gameState.player2.energy / gameState.player2.maxEnergy) * 100;
            
            player1EnergyBar.style.width = `${player1EnergyPercent}%`;
            player2EnergyBar.style.width = `${player2EnergyPercent}%`;
            
            player1EnergyValue.textContent = Math.floor(gameState.player1.energy);
            player2EnergyValue.textContent = Math.floor(gameState.player2.energy);
            
            // 更新护盾值（上限100）
            const maxShield = GAME_CONFIG.MAX_SHIELD || 100;
            const player1CurrentShield = Math.min(gameState.player1.shield || 0, maxShield);
            const player2CurrentShield = Math.min(gameState.player2.shield || 0, maxShield);
            const player1ShieldPercent = (player1CurrentShield / maxShield) * 100;
            const player2ShieldPercent = (player2CurrentShield / maxShield) * 100;
            
            player1ShieldBar.style.width = `${player1ShieldPercent}%`;
            player2ShieldBar.style.width = `${player2ShieldPercent}%`;
            
            player1ShieldValue.textContent = Math.floor(player1CurrentShield);
            player2ShieldValue.textContent = Math.floor(player2CurrentShield);
            
            // 更新玩家属性显示
            updatePlayerAttributes();
            
                // 更新buff显示 - 第一行显示选择的Buff,第二行显示随机buff
            // 玩家一
            const player1SelectedBuff = gameState.player1.buff ? BUFFS[gameState.player1.buff].name : '无';
            const player1RandomBuff = gameState.player1.randomBuff && RANDOM_BUFFS ? RANDOM_BUFFS[gameState.player1.randomBuff].name : '无';

            // 如果是魅影骑士，添加长矛类型显示
            let player1ThirdLine = '';
            if (gameState.player1.buff === 'ghostknight' && gameState.player1.spearType) {
                const spearTypeName = gameState.player1.spearType === 'fire' ? '火矛' : '冰矛';
                const spearColor = gameState.player1.spearType === 'fire' ? '#ff0000' : '#87CEEB';
                player1ThirdLine = `<div class="buff-row spear-type" style="color: ${spearColor}">武器: ${spearTypeName}</div>`;
            } else if (gameState.player1.buff === 'goldshield') {
                const formName = gameState.player1.form === 'attack' ? '攻击形态' : '防御形态';
                const formColor = gameState.player1.form === 'attack' ? '#FFD700' : '#87CEEB';
                player1ThirdLine = `<div class="buff-row form-type" style="color: ${formColor}">形态: ${formName}</div>`;
            } else if (gameState.player1.buff === 'bomber') {
                const formName = gameState.player1.form === 'throw' ? '投掷模式' : '放置模式';
                const formColor = gameState.player1.form === 'throw' ? '#FF6B6B' : '#4ECDC4';
                player1ThirdLine = `<div class="buff-row form-type" style="color: ${formColor}">形态: ${formName}</div>`;
            }

            // 保底机制显示（不死战士）
            let player1FourthLine = '';
            let player1FifthLine = '';
            if (gameState.player1.buff === 'immortal' && gameState.player1.buffData.safetyMechanism) {
                if (gameState.player1.buffData.safetyMechanismActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player1.buffData.safetyMechanismStartTime;
                    const duration = gameState.player1.buffData.safetyMechanismDuration || 3000;
                    const remaining = Math.max(0, duration - elapsed);
                    player1FourthLine = `<div class="buff-row safety-active" style="color: #FFD700">保底机制倒计时:${((remaining / 1000).toFixed(2))}s</div>`;
                } else {
                    const currentTime = Date.now();
                    const lastTrigger = gameState.player1.buffData.safetyMechanismLastTrigger || 0;
                    const cooldown = gameState.player1.buffData.safetyMechanismCooldown || 5000;
                    const remaining = Math.max(0, cooldown - (currentTime - lastTrigger));
                    if (remaining > 0) {
                        player1FifthLine = `<div class="buff-row safety-cd" style="color: #ff6b6b">触发cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                    }
                }
            }

            // 明哲保身显示（金盾战神觉醒）
            if (gameState.player1.buff === 'goldshield' && gameState.player1.buffData.wisdomSelfPreservation) {
                if (gameState.player1.buffData.wisdomActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player1.buffData.wisdomStartTime;
                    const duration = gameState.player1.buffData.wisdomDuration || 3000;
                    const remaining = Math.max(0, duration - elapsed);
                    player1FourthLine = `<div class="buff-row wisdom-active" style="color: #FFD700">明哲保身倒计时:${((remaining / 1000).toFixed(2))}s</div>`;
                } else {
                    const currentTime = Date.now();
                    const lastTrigger = gameState.player1.buffData.wisdomLastTrigger || 0;
                    const cooldown = gameState.player1.buffData.wisdomCooldown || 6000;
                    const remaining = Math.max(0, cooldown - (currentTime - lastTrigger));
                    if (remaining > 0) {
                        player1FifthLine = `<div class="buff-row wisdom-cd" style="color: #ff6b6b">触发cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                    }
                }
            }

            // 觉醒buff显示
            let player1AwakeningLine = '';
            if (gameState.player1.awakeningBuff) {
                player1AwakeningLine = `<div class="buff-row awakening-buff">觉醒: ${gameState.player1.awakeningBuffName}</div>`;
            }

            // 炸弹附体（自爆）CD显示（炸弹兵觉醒）
            let player1SelfDestructCDLine = '';
            if (gameState.player1.buff === 'bomber' && gameState.player1.buffData.selfDestruct && gameState.player1.buffData.selfDestructEndTime) {
                const currentTime = Date.now();
                const cooldown = gameState.player1.buffData.selfDestructCooldown || 8000;
                const remaining = Math.max(0, cooldown - (currentTime - gameState.player1.buffData.selfDestructEndTime));
                if (remaining > 0) {
                    player1SelfDestructCDLine = `<div class="buff-row selfdestruct-cd" style="color: #ff6b6b">自爆cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                }
            }

            // 灼烧效果显示（火之使者）
            let player1BurnLine = '';
            if (gameState.player1.burning) {
                const currentTime = Date.now();
                if (currentTime < gameState.player1.burnStartTime) {
                    // 还没开始灼烧，显示等待时间
                    const waitTime = Math.max(0, gameState.player1.burnStartTime - currentTime);
                    player1BurnLine = `<div class="buff-row burn-active" style="color: #ff8844">🔥灼烧:${((waitTime / 1000).toFixed(1))}s</div>`;
                } else {
                    // 已经开始灼烧，显示剩余时间
                    const remaining = Math.max(0, gameState.player1.burnEndTime - currentTime);
                    player1BurnLine = `<div class="buff-row burn-active" style="color: #ff6600">🔥灼烧中:${((remaining / 1000).toFixed(1))}s</div>`;
                }
            }
            // 火之使者CD显示（灼烧技能cd）
            let player1BurnCDLine = '';
            if (gameState.player1.buff === 'ghostknight' && gameState.player1.buffData.fireEnvoy) {
                const currentTime = Date.now();
                const remaining = Math.max(0, gameState.player1.fireBurnCooldownEnd - currentTime);
                if (remaining > 0) {
                    // 计算剩余CD时间（灼烧结束后开始算CD，所以要减去灼烧持续时间）
                    const burnEndTime = gameState.player1.fireBurnCooldownEnd - 2000;
                    if (currentTime < burnEndTime) {
                        // 还在灼烧中，显示灼烧剩余时间（已经在burnLine显示）
                    } else {
                        // 灼烧已结束，显示CD剩余时间
                        const cdRemaining = Math.max(0, remaining);
                        player1BurnCDLine = `<div class="buff-row burn-cd" style="color: #ff6b6b">灼烧cd:${((cdRemaining / 1000).toFixed(1))}s</div>`;
                    }
                }
            }

            player1BuffIndicator.innerHTML = `
                ${player1ThirdLine}
                ${player1FourthLine}
                ${player1FifthLine}
                ${player1SelfDestructCDLine}
                ${player1BurnLine}
                ${player1BurnCDLine}
            `;
            player1BuffIndicator.style.display = 'block';

            // 玩家二
            const player2SelectedBuff = gameState.player2.buff ? BUFFS[gameState.player2.buff].name : '无';
            const player2RandomBuff = gameState.player2.randomBuff && RANDOM_BUFFS ? RANDOM_BUFFS[gameState.player2.randomBuff].name : '无';

            // 如果是魅影骑士，添加长矛类型显示
            let player2ThirdLine = '';
            if (gameState.player2.buff === 'ghostknight' && gameState.player2.spearType) {
                const spearTypeName = gameState.player2.spearType === 'fire' ? '火矛' : '冰矛';
                const spearColor = gameState.player2.spearType === 'fire' ? '#ff0000' : '#87CEEB';
                player2ThirdLine = `<div class="buff-row spear-type" style="color: ${spearColor}">武器: ${spearTypeName}</div>`;
            } else if (gameState.player2.buff === 'goldshield') {
                const formName = gameState.player2.form === 'attack' ? '攻击形态' : '防御形态';
                const formColor = gameState.player2.form === 'attack' ? '#FFD700' : '#87CEEB';
                player2ThirdLine = `<div class="buff-row form-type" style="color: ${formColor}">形态: ${formName}</div>`;
            } else if (gameState.player2.buff === 'bomber') {
                const formName = gameState.player2.form === 'throw' ? '投掷模式' : '放置模式';
                const formColor = gameState.player2.form === 'throw' ? '#FF6B6B' : '#4ECDC4';
                player2ThirdLine = `<div class="buff-row form-type" style="color: ${formColor}">形态: ${formName}</div>`;
            }

            // 保底机制显示（不死战士）
            let player2FourthLine = '';
            let player2FifthLine = '';
            if (gameState.player2.buff === 'immortal' && gameState.player2.buffData.safetyMechanism) {
                if (gameState.player2.buffData.safetyMechanismActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player2.buffData.safetyMechanismStartTime;
                    const duration = gameState.player2.buffData.safetyMechanismDuration || 3000;
                    const remaining = Math.max(0, duration - elapsed);
                    player2FourthLine = `<div class="buff-row safety-active" style="color: #FFD700">保底机制倒计时:${((remaining / 1000).toFixed(2))}s</div>`;
                } else {
                    const currentTime = Date.now();
                    const lastTrigger = gameState.player2.buffData.safetyMechanismLastTrigger || 0;
                    const cooldown = gameState.player2.buffData.safetyMechanismCooldown || 5000;
                    const remaining = Math.max(0, cooldown - (currentTime - lastTrigger));
                    if (remaining > 0) {
                        player2FifthLine = `<div class="buff-row safety-cd" style="color: #ff6b6b">触发cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                    }
                }
            }

            // 明哲保身显示（金盾战神觉醒）
            if (gameState.player2.buff === 'goldshield' && gameState.player2.buffData.wisdomSelfPreservation) {
                if (gameState.player2.buffData.wisdomActive) {
                    const currentTime = Date.now();
                    const elapsed = currentTime - gameState.player2.buffData.wisdomStartTime;
                    const duration = gameState.player2.buffData.wisdomDuration || 3000;
                    const remaining = Math.max(0, duration - elapsed);
                    player2FourthLine = `<div class="buff-row wisdom-active" style="color: #FFD700">明哲保身倒计时:${((remaining / 1000).toFixed(2))}s</div>`;
                } else {
                    const currentTime = Date.now();
                    const lastTrigger = gameState.player2.buffData.wisdomLastTrigger || 0;
                    const cooldown = gameState.player2.buffData.wisdomCooldown || 6000;
                    const remaining = Math.max(0, cooldown - (currentTime - lastTrigger));
                    if (remaining > 0) {
                        player2FifthLine = `<div class="buff-row wisdom-cd" style="color: #ff6b6b">触发cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                    }
                }
            }

            // 觉醒buff显示
            let player2AwakeningLine = '';
            if (gameState.player2.awakeningBuff) {
                player2AwakeningLine = `<div class="buff-row awakening-buff">觉醒: ${gameState.player2.awakeningBuffName}</div>`;
            }

            // 炸弹附体（自爆）CD显示（炸弹兵觉醒）
            let player2SelfDestructCDLine = '';
            if (gameState.player2.buff === 'bomber' && gameState.player2.buffData.selfDestruct && gameState.player2.buffData.selfDestructEndTime) {
                const currentTime = Date.now();
                const cooldown = gameState.player2.buffData.selfDestructCooldown || 8000;
                const remaining = Math.max(0, cooldown - (currentTime - gameState.player2.buffData.selfDestructEndTime));
                if (remaining > 0) {
                    player2SelfDestructCDLine = `<div class="buff-row selfdestruct-cd" style="color: #ff6b6b">自爆cd剩余时间:${((remaining / 1000).toFixed(2))}s</div>`;
                }
            }

            // 灼烧效果显示（火之使者）
            let player2BurnLine = '';
            if (gameState.player2.burning) {
                const currentTime = Date.now();
                if (currentTime < gameState.player2.burnStartTime) {
                    // 还没开始灼烧，显示等待时间
                    const waitTime = Math.max(0, gameState.player2.burnStartTime - currentTime);
                    player2BurnLine = `<div class="buff-row burn-active" style="color: #ff8844">🔥灼烧:${((waitTime / 1000).toFixed(1))}s</div>`;
                } else {
                    // 已经开始灼烧，显示剩余时间
                    const remaining = Math.max(0, gameState.player2.burnEndTime - currentTime);
                    player2BurnLine = `<div class="buff-row burn-active" style="color: #ff6600">🔥灼烧中:${((remaining / 1000).toFixed(1))}s</div>`;
                }
            }
            // 火之使者CD显示（灼烧技能cd）
            let player2BurnCDLine = '';
            if (gameState.player2.buff === 'ghostknight' && gameState.player2.buffData.fireEnvoy) {
                const currentTime = Date.now();
                const remaining = Math.max(0, gameState.player2.fireBurnCooldownEnd - currentTime);
                if (remaining > 0) {
                    // 计算剩余CD时间（灼烧结束后开始算CD，所以要减去灼烧持续时间）
                    const burnEndTime = gameState.player2.fireBurnCooldownEnd - 2000;
                    if (currentTime < burnEndTime) {
                        // 还在灼烧中，显示灼烧剩余时间（已经在burnLine显示）
                    } else {
                        // 灼烧已结束，显示CD剩余时间
                        const cdRemaining = Math.max(0, remaining);
                        player2BurnCDLine = `<div class="buff-row burn-cd" style="color: #ff6b6b">灼烧cd:${((cdRemaining / 1000).toFixed(1))}s</div>`;
                    }
                }
            }

            player2BuffIndicator.innerHTML = `
                ${player2ThirdLine}
                ${player2FourthLine}
                ${player2FifthLine}
                ${player2SelfDestructCDLine}
                ${player2BurnLine}
                ${player2BurnCDLine}
            `;
            player2BuffIndicator.style.display = 'block';
            
            // 更新冷却时间
            updateCooldownDisplays();
        }

        // 更新冷却时间显示
        function updateCooldownDisplays() {
            const currentTime = Date.now();
            
            // 玩家一攻击冷却
            const player1AttackRemaining = gameState.player1.lastAttackTime +
                (gameState.player1.buffData.attackCooldown || INITIAL_VALUES.attackCooldown) - currentTime;
            if (player1AttackRemaining > 0) {
                player1AttackCD.textContent = `${(player1AttackRemaining / 1000).toFixed(2)}s`;
            } else {
                player1AttackCD.textContent = "就绪";
            }

            // 玩家一回复冷却
            const player1HealRemaining = gameState.player1.lastHealTime +
                (gameState.player1.buffData.healCooldown || INITIAL_VALUES.healCooldown) - currentTime;
            if (player1HealRemaining > 0) {
                player1HealCD.textContent = `${(player1HealRemaining / 1000).toFixed(2)}s`;
            } else {
                player1HealCD.textContent = "就绪";
            }

            // 玩家二攻击冷却
            const player2AttackRemaining = gameState.player2.lastAttackTime +
                (gameState.player2.buffData.attackCooldown || INITIAL_VALUES.attackCooldown) - currentTime;
            if (player2AttackRemaining > 0) {
                player2AttackCD.textContent = `${(player2AttackRemaining / 1000).toFixed(2)}s`;
            } else {
                player2AttackCD.textContent = "就绪";
            }

            // 玩家二回复冷却
            const player2HealRemaining = gameState.player2.lastHealTime +
                (gameState.player2.buffData.healCooldown || INITIAL_VALUES.healCooldown) - currentTime;
            if (player2HealRemaining > 0) {
                player2HealCD.textContent = `${(player2HealRemaining / 1000).toFixed(2)}s`;
            } else {
                player2HealCD.textContent = "就绪";
            }
        }

        // 过滤觉醒buff显示
        function filterAwakeningBuffs(role) {
            const sections = document.querySelectorAll('.awakening-section');
            sections.forEach(section => {
                if (role === 'all') {
                    section.style.display = 'block';
                } else {
                    const sectionRole = section.getAttribute('data-role');
                    if (sectionRole === role) {
                        section.style.display = 'block';
                    } else {
                        section.style.display = 'none';
                    }
                }
            });
        }

        // 游戏主循环
        function gameLoop() {
            if (!gameState.gameActive) return;
            
            const currentTime = Date.now();
            
            // 更新时间显示（包含能量回复阶段检查）
            updateTimeDisplay();

            // 更新护盾状态
            updateShields();

            // 检查明哲保身触发（每帧检查）
            checkWisdomSelfPreservation(gameState.player1);
            checkWisdomSelfPreservation(gameState.player2);

            // 更新随机buff状态
            updateRandomBuffs(currentTime);

            // 更新毒区状态
            updatePoisonZones(currentTime);

            // 更新阿弥陀佛光圈状态
            updateAmitabhaCircles(currentTime);

            // 更新速度粒子（攻击后加速效果 + 不死战士回复后加速效果）
            // 玩家1 - 支持三种加速方式：buffData.attackBoost、attackBoostActive（金盾战神）、healBoost（不死战士）
            const player1HasBoost = (gameState.player1.buffData.attackBoost && gameState.player1.buffData.attackBoost.active) || 
                                   (gameState.player1.attackBoostActive && currentTime - gameState.player1.attackBoostStartTime < 800) ||
                                   (gameState.player1.buffData.healBoost && gameState.player1.buffData.healBoost.active);
            if (gameState.player1.isAlive && player1HasBoost) {
                const particleInterval = 30; // 每30ms生成一个粒子
                if (currentTime - gameState.lastSpeedParticleTime1 >= particleInterval) {
                    gameState.lastSpeedParticleTime1 = currentTime;
                    
                    // 生成粒子，位置在玩家身后
                    const particleCount = 1; // 每次生成1个粒子（减少一半）
                    for (let i = 0; i < particleCount; i++) {
                        // 粒子向玩家后方移动（与玩家朝向相反）
                        const backDirection = -gameState.player1.direction;
                        // 添加一点随机偏移
                        const randomOffset = (Math.random() - 0.5) * 10; // 减少偏移范围
                        
                        gameState.speedParticles.push({
                            x: gameState.player1.x + backDirection * PLAYER_SIZE * 0.5 + (Math.random() - 0.5) * 5,
                            y: gameState.player1.y + randomOffset,
                            vx: backDirection * 50 + (Math.random() - 0.5) * 15, // 向后方移动的速度（减少至1/3）
                            vy: (Math.random() - 0.5) * 30, // 垂直速度减少至1/3
                            size: 2 + Math.random() * 2, // 粒子大小调小（从4-8变为2-4）
                            color: gameState.player1.color,
                            startTime: currentTime,
                            duration: 300 // 粒子持续300ms（减少一点）
                        });
                    }
                }
            }
            
            // 玩家2 - 支持三种加速方式：buffData.attackBoost、attackBoostActive（金盾战神）、healBoost（不死战士）
            const player2HasBoost = (gameState.player2.buffData.attackBoost && gameState.player2.buffData.attackBoost.active) || 
                                   (gameState.player2.attackBoostActive && currentTime - gameState.player2.attackBoostStartTime < 800) ||
                                   (gameState.player2.buffData.healBoost && gameState.player2.buffData.healBoost.active);
            if (gameState.player2.isAlive && player2HasBoost) {
                const particleInterval = 30; // 每30ms生成一个粒子
                if (currentTime - gameState.lastSpeedParticleTime2 >= particleInterval) {
                    gameState.lastSpeedParticleTime2 = currentTime;
                    
                    // 生成粒子，位置在玩家身后
                    const particleCount = 1; // 每次生成1个粒子（减少一半）
                    for (let i = 0; i < particleCount; i++) {
                        // 粒子向玩家后方移动（与玩家朝向相反）
                        const backDirection = -gameState.player2.direction;
                        // 添加一点随机偏移
                        const randomOffset = (Math.random() - 0.5) * 10; // 减少偏移范围
                        
                        gameState.speedParticles.push({
                            x: gameState.player2.x + backDirection * PLAYER_SIZE * 0.5 + (Math.random() - 0.5) * 5,
                            y: gameState.player2.y + randomOffset,
                            vx: backDirection * 50 + (Math.random() - 0.5) * 15, // 向后方移动的速度（减少至1/3）
                            vy: (Math.random() - 0.5) * 30, // 垂直速度减少至1/3
                            size: 2 + Math.random() * 2, // 粒子大小调小（从4-8变为2-4）
                            color: gameState.player2.color,
                            startTime: currentTime,
                            duration: 300 // 粒子持续300ms（减少一点）
                        });
                    }
                }
            }

            // 处理玩家一移动
            let player1SpeedMultiplier = gameState.player1.buffData.speedMultiplier || 1;

            // 检查是否是金盾战神防御形态
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                player1SpeedMultiplier = gameState.player1.buffData.defenseSpeedMultiplier || 0.9; // 防御形态移速
            }

            // 检查是否处于攻击后加速状态
            if (gameState.player1.buffData.attackBoost && gameState.player1.buffData.attackBoost.active) {
                const boostElapsed = currentTime - gameState.player1.buffData.attackBoost.startTime;
                if (boostElapsed >= gameState.player1.buffData.attackBoost.duration) {
                    gameState.player1.buffData.attackBoost.active = false;
                }
            }

            // 检查是否处于回复后加速状态（不死战士）
            if (gameState.player1.buffData.healBoost && gameState.player1.buffData.healBoost.active) {
                const boostElapsed = currentTime - gameState.player1.buffData.healBoost.startTime;
                if (boostElapsed >= gameState.player1.buffData.healBoost.duration) {
                    gameState.player1.buffData.healBoost.active = false;
                }
                // 回复后加速使用speedAddition，在后面统一处理
            }

            // 检查是否处于金盾战神攻击后加速状态（仅在攻击形态有效）
            if (gameState.player1.attackBoostActive) {
                const boostElapsed = currentTime - gameState.player1.attackBoostStartTime;
                if (boostElapsed >= 800) { // 持续0.8s
                    gameState.player1.attackBoostActive = false;
                } else if (!(gameState.player1.buffData.goldshield && gameState.player1.form === 'defense')) {
                    player1SpeedMultiplier = 1.8; // 1.8倍移速，持续0.8s
                }
            }

            // 检查攻击加速是否过期
            if (gameState.player1.buffData.attackBoost && gameState.player1.buffData.attackBoost.active) {
                const boostElapsed = currentTime - gameState.player1.buffData.attackBoost.startTime;
                if (boostElapsed >= gameState.player1.buffData.attackBoost.duration) {
                    gameState.player1.buffData.attackBoost.active = false;
                }
            }

            // 处理减速效果（移除过期的减速效果）
            gameState.player1.slowEffects = gameState.player1.slowEffects.filter(effect => {
                return currentTime - effect.startTime < effect.duration;
            });

            // 应用减速效果
            if (gameState.player1.slowEffects.length > 0) {
                let totalSlowMultiplier = 1;
                gameState.player1.slowEffects.forEach(effect => {
                    totalSlowMultiplier *= (1 - effect.multiplier);
                });
                player1SpeedMultiplier *= totalSlowMultiplier;
            }

            // 处理灼烧效果（火之使者）
            if (gameState.player1.burning && gameState.player1.isAlive) {
                if (currentTime >= gameState.player1.burnEndTime) {
                    gameState.player1.burning = false;
                    gameState.player1.burnStartTime = 0;
                    gameState.player1.burnEndTime = 0;
                    gameState.player1.burnDamage = 0;
                } else if (currentTime >= gameState.player1.burnStartTime) {
                    // 每0.5秒造成一次灼烧伤害
                    if (currentTime - gameState.player1.burnLastTickTime >= 500) {
                        gameState.player1.burnLastTickTime = currentTime;
                        const burnDamage = gameState.player1.burnDamage;
                        gameState.player1.health = Math.max(0, gameState.player1.health - burnDamage);
                        showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${burnDamage}`, '#ff6600', 'right');
                    }
                }
            }

            // 应用觉醒buff移速加成和随机buff移速加成
            let player1Speed = gameState.player1.speed * player1SpeedMultiplier;
            // 应用觉醒buff移速加成（如暗影杀手幻影觉醒的+90）
            player1Speed += (gameState.player1.buffData.speedAddition || 0) * gameState.player1.speed / 300;
            // 应用随机buff移速加成（如移速神力的+120）
            player1Speed += (gameState.player1.randomBuffSpeedAddition || 0) * gameState.player1.speed / 300;
            // 应用回复后加速（不死战士）
            if (gameState.player1.buffData.healBoost && gameState.player1.buffData.healBoost.active) {
                player1Speed += (gameState.player1.buffData.healBoost.speedAddition || 0) * gameState.player1.speed / 300;
            }
            // 应用攻击后加速（同时支持speedAddition和speedMultiplier两种模式）
            if (gameState.player1.buffData.attackBoost && gameState.player1.buffData.attackBoost.active) {
                if (gameState.player1.buffData.attackBoost.speedAddition !== undefined) {
                    player1Speed += gameState.player1.buffData.attackBoost.speedAddition * gameState.player1.speed / 300;
                } else if (gameState.player1.buffData.attackBoost.speedMultiplier !== undefined) {
                    player1Speed *= gameState.player1.buffData.attackBoost.speedMultiplier;
                }
            }
            // 应用炸弹附体（自爆）状态移速加成（+90）
            if (gameState.player1.buffData.selfDestructActive) {
                player1Speed += (gameState.player1.buffData.selfDestructSpeedAddition || 90) * gameState.player1.speed / 300;
            }

            // 检查玩家一是否被眩晕
            const player1Stunned = gameState.player1.stunned && currentTime < gameState.player1.stunEndTime;
            if (!player1Stunned && gameState.player1.stunned) {
                gameState.player1.stunned = false;
            }

            // 处理火星大力拳击退效果
            if (gameState.player1.knockbackEffect) {
                const elapsed = currentTime - gameState.player1.knockbackEffect.startTime;
                const progress = Math.min(elapsed / gameState.player1.knockbackEffect.duration, 1);
                
                if (progress < 1) {
                    // 击退中，线性移动到目标位置
                    gameState.player1.x = gameState.player1.knockbackEffect.startX + 
                                         (gameState.player1.knockbackEffect.endX - gameState.player1.knockbackEffect.startX) * progress;
                } else {
                    // 击退结束，确保在目标位置
                    gameState.player1.x = gameState.player1.knockbackEffect.endX;
                    gameState.player1.knockbackEffect = null;
                }
            }

            if (!player1Stunned) {
                // 铁拳宗师攻击期间也允许正常移动（包括左右移动）
                if (gameState.keysPressed.has('KeyW') && gameState.player1.y > PLAYER_SIZE * 2) {
                    gameState.player1.y -= player1Speed;
                }
                if (gameState.keysPressed.has('KeyA') && gameState.player1.x > PLAYER_SIZE * 1.5) {
                    gameState.player1.x -= player1Speed;
                    gameState.player1.direction = -1;
                }
                if (gameState.keysPressed.has('KeyS') && gameState.player1.y < canvas.height - PLAYER_SIZE * 2) {
                    gameState.player1.y += player1Speed;
                }
                if (gameState.keysPressed.has('KeyD') && gameState.player1.x < canvas.width - PLAYER_SIZE * 1.5) {
                    gameState.player1.x += player1Speed;
                    gameState.player1.direction = 1;
                }
            }

            // 处理玩家二移动
            let player2SpeedMultiplier = gameState.player2.buffData.speedMultiplier || 1;

            // 检查是否是金盾战神防御形态
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                player2SpeedMultiplier = gameState.player2.buffData.defenseSpeedMultiplier || 0.9; // 防御形态移速
            }

            // 检查是否处于攻击后加速状态
            if (gameState.player2.buffData.attackBoost && gameState.player2.buffData.attackBoost.active) {
                const boostElapsed = currentTime - gameState.player2.buffData.attackBoost.startTime;
                if (boostElapsed >= gameState.player2.buffData.attackBoost.duration) {
                    gameState.player2.buffData.attackBoost.active = false;
                }
            }

            // 检查是否处于回复后加速状态（不死战士）
            if (gameState.player2.buffData.healBoost && gameState.player2.buffData.healBoost.active) {
                const boostElapsed = currentTime - gameState.player2.buffData.healBoost.startTime;
                if (boostElapsed >= gameState.player2.buffData.healBoost.duration) {
                    gameState.player2.buffData.healBoost.active = false;
                }
                // 回复后加速使用speedAddition，在后面统一处理
            }

            // 检查是否处于金盾战神攻击后加速状态（仅在攻击形态有效）
            if (gameState.player2.attackBoostActive) {
                const boostElapsed = currentTime - gameState.player2.attackBoostStartTime;
                if (boostElapsed >= 800) { // 持续0.8s
                    gameState.player2.attackBoostActive = false;
                } else if (!(gameState.player2.buffData.goldshield && gameState.player2.form === 'defense')) {
                    player2SpeedMultiplier = 1.8; // 1.8倍移速，持续0.8s
                }
            }

            // 处理减速效果（移除过期的减速效果）
            gameState.player2.slowEffects = gameState.player2.slowEffects.filter(effect => {
                return currentTime - effect.startTime < effect.duration;
            });

            // 应用减速效果
            if (gameState.player2.slowEffects.length > 0) {
                let totalSlowMultiplier = 1;
                gameState.player2.slowEffects.forEach(effect => {
                    totalSlowMultiplier *= (1 - effect.multiplier);
                });
                player2SpeedMultiplier *= totalSlowMultiplier;
            }

            // 处理灼烧效果（火之使者）
            if (gameState.player2.burning && gameState.player2.isAlive) {
                if (currentTime >= gameState.player2.burnEndTime) {
                    gameState.player2.burning = false;
                    gameState.player2.burnStartTime = 0;
                    gameState.player2.burnEndTime = 0;
                    gameState.player2.burnDamage = 0;
                } else if (currentTime >= gameState.player2.burnStartTime) {
                    // 每0.5秒造成一次灼烧伤害
                    if (currentTime - gameState.player2.burnLastTickTime >= 500) {
                        gameState.player2.burnLastTickTime = currentTime;
                        const burnDamage = gameState.player2.burnDamage;
                        gameState.player2.health = Math.max(0, gameState.player2.health - burnDamage);
                        showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${burnDamage}`, '#ff6600', 'left');
                    }
                }
            }

            // 应用觉醒buff移速加成和随机buff移速加成
            let player2Speed = gameState.player2.speed * player2SpeedMultiplier;
            // 应用觉醒buff移速加成（如暗影杀手幻影觉醒的+90）
            player2Speed += (gameState.player2.buffData.speedAddition || 0) * gameState.player2.speed / 300;
            // 应用随机buff移速加成（如移速神力的+120）
            player2Speed += (gameState.player2.randomBuffSpeedAddition || 0) * gameState.player2.speed / 300;
            // 应用回复后加速（不死战士）
            if (gameState.player2.buffData.healBoost && gameState.player2.buffData.healBoost.active) {
                player2Speed += (gameState.player2.buffData.healBoost.speedAddition || 0) * gameState.player2.speed / 300;
            }
            // 应用攻击后加速（同时支持speedAddition和speedMultiplier两种模式）
            if (gameState.player2.buffData.attackBoost && gameState.player2.buffData.attackBoost.active) {
                if (gameState.player2.buffData.attackBoost.speedAddition !== undefined) {
                    player2Speed += gameState.player2.buffData.attackBoost.speedAddition * gameState.player2.speed / 300;
                } else if (gameState.player2.buffData.attackBoost.speedMultiplier !== undefined) {
                    player2Speed *= gameState.player2.buffData.attackBoost.speedMultiplier;
                }
            }
            // 应用炸弹附体（自爆）状态移速加成（+90）
            if (gameState.player2.buffData.selfDestructActive) {
                player2Speed += (gameState.player2.buffData.selfDestructSpeedAddition || 90) * gameState.player2.speed / 300;
            }

            // 检查玩家二是否被眩晕
            const player2Stunned = gameState.player2.stunned && currentTime < gameState.player2.stunEndTime;
            if (!player2Stunned && gameState.player2.stunned) {
                gameState.player2.stunned = false;
            }

            // 处理火星大力拳击退效果
            if (gameState.player2.knockbackEffect) {
                const elapsed = currentTime - gameState.player2.knockbackEffect.startTime;
                const progress = Math.min(elapsed / gameState.player2.knockbackEffect.duration, 1);
                
                if (progress < 1) {
                    // 击退中，线性移动到目标位置
                    gameState.player2.x = gameState.player2.knockbackEffect.startX + 
                                         (gameState.player2.knockbackEffect.endX - gameState.player2.knockbackEffect.startX) * progress;
                } else {
                    // 击退结束，确保在目标位置
                    gameState.player2.x = gameState.player2.knockbackEffect.endX;
                    gameState.player2.knockbackEffect = null;
                }
            }

            if (!player2Stunned) {
                // 铁拳宗师攻击期间也允许正常移动（包括左右移动）
                if (gameState.keysPressed.has('ArrowUp') && gameState.player2.y > PLAYER_SIZE * 2) {
                    gameState.player2.y -= player2Speed;
                }
                if (gameState.keysPressed.has('ArrowLeft') && gameState.player2.x > PLAYER_SIZE * 1.5) {
                    gameState.player2.x -= player2Speed;
                    gameState.player2.direction = -1;
                }
                if (gameState.keysPressed.has('ArrowDown') && gameState.player2.y < canvas.height - PLAYER_SIZE * 2) {
                    gameState.player2.y += player2Speed;
                }
                if (gameState.keysPressed.has('ArrowRight') && gameState.player2.x < canvas.width - PLAYER_SIZE * 1.5) {
                    gameState.player2.x += player2Speed;
                    gameState.player2.direction = 1;
                }
            }
            
            // 处理玩家一攻击
            if (gameState.keysPressed.has('KeyF') && !player1Stunned) {
                const baseAttackCooldown = gameState.player1.buffData.attackCooldown || INITIAL_VALUES.attackCooldown;
                const attackCooldown = baseAttackCooldown * (gameState.player1.randomBuffAttackCooldownMultiplier || 1);
                const attackEnergyCost = gameState.player1.buffData.attackEnergyCost || INITIAL_VALUES.attackEnergyCost;
                
                // 铁拳宗师：攻击期间不接受新的攻击指令，防止动作中断
                if (gameState.player1.buffData.ironfist && gameState.player1.isPunching) {
                    // 正在攻击中，忽略新的攻击输入
                } else if (gameState.player1.energy >= attackEnergyCost && 
                    currentTime - gameState.player1.lastAttackTime > attackCooldown) {
                    
                    const baseDamage = gameState.player1.buffData.attackDamage || INITIAL_VALUES.attackDamage;
                    let damage = baseDamage * (gameState.player1.randomBuffDamageMultiplier || 1);
                    damage += gameState.player1.randomBuffDamageBonus || 0;
                    
                    // 检查暴击（暴击倍率将在命中时应用）
                    const critRate = (gameState.player1.buffData.critRate || 0) + (gameState.player1.randomBuffCritRateBonus || 0);
                    const critMultiplier = gameState.player1.buffData.critMultiplier || 2;
                    const isCrit = Math.random() < critRate;
                    
                    // 检查是否是金盾战神攻击
                    if (gameState.player1.buffData.goldshield) {
                        const isAttackForm = gameState.player1.form === 'attack';
                        const isFlyingShieldWarrior = gameState.player1.buffData.flyingShieldWarrior;
                        const isStarMessenger = gameState.player1.buffData.starMessenger;

                        if (isAttackForm && isFlyingShieldWarrior) {
                            // 飞盾战士：向4个方向发射金色小盾牌（角度为2°, 6°, -2°, -6°）
                            const shieldAngles = gameState.player1.buffData.shieldAngles || [2, 6, -2, -6];
                            const shieldSize = PROJECTILE_SIZE * 2.5;
                            const shieldStartX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);

                            shieldAngles.forEach((angle, index) => {
                                const angleRad = angle * Math.PI / 180;
                                const baseAngle = gameState.player1.direction === 1 ? 0 : Math.PI;
                                const finalAngle = baseAngle + angleRad;

                                const speedX = Math.cos(finalAngle) * 8;
                                const speedY = Math.sin(finalAngle) * 8;

                                // 使用buffData.attackDamage（已包含+20%伤害）
                                let shieldDamage = gameState.player1.buffData.attackDamage || 60;
                                // 应用随机buff伤害加成
                                shieldDamage *= gameState.player1.randomBuffDamageMultiplier || 1;
                                shieldDamage += gameState.player1.randomBuffDamageBonus || 0;

                                gameState.projectiles.push({
                                    x: shieldStartX,
                                    y: gameState.player1.y,
                                    startX: shieldStartX,
                                    startY: gameState.player1.y,
                                    targetX: shieldStartX + Math.cos(finalAngle) * 700,
                                    targetY: gameState.player1.y + Math.sin(finalAngle) * 700,
                                    speedX: speedX,
                                    speedY: speedY,
                                    owner: 'player1',
                                    ownerId: 1,
                                    color: '#FFD700',
                                    damage: shieldDamage,
                                    isGoldShield: true,
                                    isStarMessenger: isStarMessenger,
                                    phase: 'out',
                                    stayStartTime: 0,
                                    hitTargets: new Set(),
                                    size: shieldSize,
                                    hasReturned: false,
                                    isCrit: isCrit,
                                    critMultiplier: critMultiplier
                                });
                            });

                            // 攻击后获得0.8s加速(移速+60)
                            gameState.player1.attackBoostActive = true;
                            gameState.player1.attackBoostStartTime = currentTime;
                        } else if (isAttackForm) {
                            // 攻击形态：发射金色小盾牌
                            const shieldStartX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                            const shieldTargetX = gameState.player1.x + (gameState.player1.direction * 700);
                            const shieldSize = PROJECTILE_SIZE * 2.5; // 2.5倍普通子弹大小
                            
                            // 攻击形态金色盾牌伤害80，应用随机buff加成
                            let attackShieldDamage = 80;
                            attackShieldDamage *= gameState.player1.randomBuffDamageMultiplier || 1;
                            attackShieldDamage += gameState.player1.randomBuffDamageBonus || 0;

                            gameState.projectiles.push({
                                x: shieldStartX,
                                y: gameState.player1.y,
                                startX: shieldStartX,
                                startY: gameState.player1.y,
                                targetX: shieldTargetX,
                                speedX: gameState.player1.direction * 8,
                                speedY: 0,
                                owner: 'player1',
                                ownerId: 1,
                                color: '#FFD700',
                                damage: attackShieldDamage, // 攻击形态金色盾牌伤害80
                                isGoldShield: true,
                                isStarMessenger: isStarMessenger,
                                phase: 'out', // 'out'表示飞出, 'stay'表示停留, 'return'表示返回
                                stayStartTime: 0,
                                hitTargets: new Set(),
                                size: shieldSize,
                                hasReturned: false, // 是否已反弹过
                                isCrit: isCrit,
                                critMultiplier: critMultiplier
                            });

                            // 攻击后获得0.8s加速(移速+60)
                            gameState.player1.attackBoostActive = true;
                            gameState.player1.attackBoostStartTime = currentTime;
                        } else {
                            // 防御形态：发射普通子弹
                            // 防御形态普通子弹伤害60，应用随机buff加成
                            let defenseNormalDamage = 60;
                            defenseNormalDamage *= gameState.player1.randomBuffDamageMultiplier || 1;
                            defenseNormalDamage += gameState.player1.randomBuffDamageBonus || 0;
                            
                            gameState.projectiles.push({
                                x: gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5),
                                y: gameState.player1.y,
                                speedX: gameState.player1.direction * 10,
                                speedY: 0,
                                owner: 'player1',
                                color: gameState.player1.color,
                                damage: defenseNormalDamage, // 防御形态普通子弹伤害60
                                isStarMessenger: isStarMessenger,
                                isCrit: isCrit,
                                critMultiplier: critMultiplier
                            });
                        }

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;
                    }
                    // 检查是否是炸弹兵攻击
                    else if (gameState.player1.buffData.bomber) {
                        const isThrowForm = gameState.player1.form === 'throw';
                        
                        // 获取对应形态的攻击冷却时间（应用随机buff）
                        const bombAttackCooldown = isThrowForm ? 
                            (gameState.player1.buffData.attackCooldown || 600) : 
                            (gameState.player1.buffData.placeAttackCooldown || 800);
                        const finalAttackCooldown = bombAttackCooldown * (gameState.player1.randomBuffAttackCooldownMultiplier || 1);
                        
                        if (gameState.player1.energy >= attackEnergyCost && 
                            currentTime - gameState.player1.lastAttackTime > finalAttackCooldown) {
                            
                            if (isThrowForm) {
                                // 投掷模式：投掷抛物线炸弹
                                const bombStartX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                                const bombStartY = gameState.player1.y - PLAYER_SIZE * 0.5;
                                const maxDistance = 800; // 飞行800像素
                                const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 8;
                                
                                // 检查是否有连环炸弹觉醒buff
                                const chainBombCount = gameState.player1.buffData.chainBomb ? 
                                    (gameState.player1.buffData.chainBombCount || 2) : 1;
                                const chainBombInterval = gameState.player1.buffData.chainBombInterval || 150;
                                const chainBombMultiplier = gameState.player1.buffData.chainBombDamageMultiplier || 1;
                                const chainBombHeal = gameState.player1.buffData.chainBombHealOnHit || 0;
                                
                                for (let i = 0; i < chainBombCount; i++) {
                                    setTimeout(() => {
                                        if (!gameState.gameActive) return;
                                        gameState.thrownBombs.push({
                                            x: bombStartX,
                                            y: bombStartY,
                                            startX: bombStartX,
                                            startY: bombStartY,
                                            targetX: bombStartX + gameState.player1.direction * maxDistance,
                                            speedX: gameState.player1.direction * baseSpeed,
                                            owner: 'player1',
                                            ownerId: 1,
                                            color: gameState.player1.color,
                                            collisionDamage: Math.floor((gameState.player1.buffData.attackDamage || 50) * chainBombMultiplier),
                                            explosionDamage: Math.floor((gameState.player1.buffData.throwExplosionDamage || 80) * chainBombMultiplier),
                                            explosionRadius: 100,
                                            hasCollided: false,
                                            time: 0,
                                            maxTime: 60,
                                            chainBombHeal: chainBombHeal // 炸到敌方回复生命值
                                        });
                                    }, i * chainBombInterval);
                                }
                            } else {
                                // 放置模式：放置定时炸弹
                                // 检查是否有定时爆破觉醒buff
                                const hasTimedBlast = gameState.player1.buffData.timedBlast;
                                const countdown = hasTimedBlast ? 
                                    (gameState.player1.buffData.timedBlastCountdown || 1500) : 2000;
                                const explosionRadius = hasTimedBlast ? 
                                    (gameState.player1.buffData.timedBlastRadius || 220) : 130;
                                const energyDrain = hasTimedBlast ? 
                                    (gameState.player1.buffData.timedBlastEnergyDrain || 90) : 
                                    (gameState.player1.buffData.placeEnergyDrain || 30);
                                
                                gameState.placedBombs.push({
                                    x: gameState.player1.x,
                                    y: gameState.player1.y + PLAYER_SIZE * 0.5, // 在脚下
                                    owner: 'player1',
                                    ownerId: 1,
                                    color: gameState.player1.color,
                                    explosionDamage: gameState.player1.buffData.placeExplosionDamage || 110,
                                    energyDrain: energyDrain,
                                    explosionRadius: explosionRadius,
                                    countdown: countdown,
                                    startTime: currentTime,
                                    hasExploded: false,
                                    timedBlast: hasTimedBlast // 标记是否为定时爆破模式
                                });
                            }
                            
                            gameState.player1.energy -= attackEnergyCost;
                            gameState.player1.lastAttackTime = currentTime;
                            
                            // 攻击后加速
                            if (gameState.player1.buffData.attackBoost) {
                                gameState.player1.buffData.attackBoost.active = true;
                                gameState.player1.buffData.attackBoost.startTime = currentTime;
                            }
                        }
                    }
                    // 检查是否是回旋镖投手攻击
                    else if (gameState.player1.buffData.boomerang) {
                        // 回旋镖攻击：发射回旋镖，以弧形轨迹飞出，离自己一定距离后直线飞回自身位置
                        const boomerangCount = gameState.player1.buffData.boomerangCount || 1;
                        const boomerangDelay = gameState.player1.buffData.boomerangDelay || 0;
                        const maxDistance = gameState.player1.buffData.boomerangMaxDistance || 650;
                        const arcTrajectory = gameState.player1.buffData.arcTrajectory || false;
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 0.4) * 20;
                        const isStarMessenger = gameState.player1.buffData.starMessenger;

                        // 发射回旋镖的函数
                        const fireBoomerang = (index) => {
                            const boomerangStartX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                            const boomerangStartY = gameState.player1.y;
                            const targetX = gameState.player1.x + (gameState.player1.direction * maxDistance);

                            gameState.projectiles.push({
                                x: boomerangStartX,
                                y: boomerangStartY,
                                startX: boomerangStartX,
                                startY: boomerangStartY,
                                targetX: targetX,
                                targetY: boomerangStartY,
                                speedX: gameState.player1.direction * baseSpeed,
                                speedY: 0,
                                owner: 'player1',
                                ownerId: 1,
                                color: gameState.player1.color,
                                damage: damage,
                                isBoomerang: true,
                                isStarMessenger: isStarMessenger,
                                phase: 'out', // 'out'表示飞出，'in'表示飞回
                                hitTargets: new Set(), // 记录已击中的目标
                                arcTrajectory: arcTrajectory,
                                arcPhase: 0, // 弧形轨迹相位
                                arcAmplitude: index === 0 ? 0 : (index === 1 ? 80 : -80), // 三个回旋镖的弧度不同
                                isCrit: isCrit // 标记是否暴击
                            });
                        };

                        // 发射第一个回旋镖
                        fireBoomerang(0);

                        // 延迟发射后续回旋镖
                        for (let i = 1; i < boomerangCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    fireBoomerang(i);
                                }
                            }, boomerangDelay * i);
                        }

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 攻击后加速
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是火箭弹手（机关枪手觉醒）
                    else if (gameState.player1.buffData.rocketGunner) {
                        const projectileX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player1.y;
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 10;
                        const rocketDamage = gameState.player1.buffData.rocketDamage || 200;
                        const rocketExplodeDistance = gameState.player1.buffData.rocketExplodeDistance || 600;
                        const smallRocketDamage = gameState.player1.buffData.smallRocketDamage || 70;
                        
                        // 应用增伤效果（如增伤神力）
                        const damageMultiplier = gameState.player1.randomBuffDamageMultiplier || 1;

                        gameState.projectiles.push({
                            x: projectileX,
                            y: projectileY,
                            speedX: gameState.player1.direction * baseSpeed,
                            speedY: 0,
                            owner: 'player1',
                            color: gameState.player1.color,
                            damage: rocketDamage * damageMultiplier, // 大火箭弹伤害（支持增伤）
                            isRocket: true, // 标记为火箭弹
                            explosionDistance: rocketExplodeDistance, // 爆炸距离
                            traveledDistance: 0, // 已移动距离
                            startX: projectileX, // 记录起始位置
                            smallRocketDamage: smallRocketDamage * damageMultiplier // 小火箭弹伤害（支持增伤）
                        });

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是激光剑攻击（暗影杀手）
                    else if (gameState.player1.buffData.laserSword) {
                        // 激光剑攻击
                        gameState.player1.laserSwordActive = true;
                        gameState.player1.laserSwordStartTime = currentTime;
                        gameState.player1.laserSwordHitPlayers.clear();

                        // 0.5秒后结束激光剑攻击
                        setTimeout(() => {
                            if (gameState.gameActive) {
                                gameState.player1.laserSwordActive = false;
                            }
                        }, 500);

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是连发子弹（机关枪手）
                    else if (gameState.player1.buffData.burstShot && gameState.player1.buffData.burstCount && gameState.player1.buffData.burstDelay) {
                        const projectileX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player1.y;
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 10;
                        const burstCount = gameState.player1.buffData.burstCount || 3;
                        const burstDelay = gameState.player1.buffData.burstDelay || 200;

                        // 连发子弹：不同时发射，每颗间隔指定时间
                        for (let i = 0; i < burstCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    const delayedX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                                    const delayedY = gameState.player1.y;
                                    gameState.projectiles.push({
                                        x: delayedX,
                                        y: delayedY,
                                        speedX: gameState.player1.direction * baseSpeed,
                                        speedY: 0,
                                        owner: 'player1',
                                        color: gameState.player1.color,
                                        damage: damage,
                                        isCrit: isCrit // 标记是否暴击
                                    });
                                }
                            }, i * burstDelay);
                        }

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是阿弥陀佛攻击
                    else if (gameState.player1.buffData.amitabha) {
                        const radius = gameState.player1.buffData.amitabhaRadius || 100;
                        const damage = gameState.player1.buffData.amitabhaDamage || 50;
                        const duration = gameState.player1.buffData.amitabhaDuration || 1000;

                        // 创建光圈效果
                        gameState.amitabhaCircles.push({
                            x: gameState.player1.x,
                            y: gameState.player1.y,
                            radius: radius,
                            damage: damage,
                            owner: 'player1',
                            ownerId: 1,
                            startTime: currentTime,
                            duration: duration,
                            hitTargets: new Set()
                        });

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;
                    }
                    // 检查是否是激光攻击（行星飞船）
                    else if (gameState.player1.buffData.laser) {
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player1.buffData.starMessenger;

                        // 行星飞船：连续向前方发射2道激光，间隔0.15s
                        const laserCount = gameState.player1.buffData.laserCount || 2;
                        const laserDelay = 150; // 0.15秒

                        for (let i = 0; i < laserCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    // 创建激光投射物
                                    const projectile = {
                                        x: gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5),
                                        y: gameState.player1.y,
                                        speedX: gameState.player1.direction * baseSpeed,
                                        speedY: 0,
                                        owner: 'player1',
                                        color: gameState.player1.color,
                                        damage: damage,
                                        isLaser: true,
                                        isStarMessenger: isStarMessenger,
                                        isCrit: isCrit // 标记是否暴击
                                    };

                                    gameState.projectiles.push(projectile);
                                }
                            }, i * laserDelay);
                        }

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是多子弹BUFF（裂空神射手或六芒星裁者）
                    else if (gameState.player1.buffData.multiShot && gameState.player1.buffData.multiShotCount > 1) {
                        const projectileX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player1.y;
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player1.buffData.starMessenger;

                        // 检查是否是六芒星裁者(需要延时发射)
                        const isStarbreaker = gameState.player1.buffData.starbreaker;

                        if (isStarbreaker) {
                            // 六芒星裁者：按指定时间间隔发射6个方向的子弹
                            // 0°(0s), 60°(0.06s), 120°(0.12s), 180°(0.18s), 240°(0.24s), 300°(0.3s)
                            const angles = [0, 60, 120, 180, 240, 300];
                            const delays = [0, 60, 120, 180, 240, 300];

                            angles.forEach((angleDeg, index) => {
                                setTimeout(() => {
                                    if (gameState.gameActive) {
                                        const angle = angleDeg * Math.PI / 180;
                                        const speedX = baseSpeed * Math.cos(angle);
                                        const speedY = baseSpeed * Math.sin(angle);

                                        gameState.projectiles.push({
                                            x: gameState.player1.x,
                                            y: gameState.player1.y,
                                            speedX: speedX,
                                            speedY: speedY,
                                            owner: 'player1',
                                            color: gameState.player1.color,
                                            damage: damage,
                                            isStarMessenger: isStarMessenger,
                                            isCrit: isCrit // 标记是否暴击
                                        });
                                    }
                                }, delays[index]);
                            });

                            gameState.player1.energy -= attackEnergyCost;
                            gameState.player1.lastAttackTime = currentTime;

                            // 检查是否有攻击后加速效果
                            if (gameState.player1.buffData.attackBoost) {
                                gameState.player1.buffData.attackBoost.active = true;
                                gameState.player1.buffData.attackBoost.startTime = currentTime;
                            }
                        } else {
                            // 裂空神射手等：立即发射多颗扇形子弹
                            for (let i = 0; i < gameState.player1.buffData.multiShotCount; i++) {
                                const angle = (gameState.player1.buffData.multiShotAngles[i] || 0) * Math.PI / 180;
                                const speedX = gameState.player1.direction * baseSpeed * Math.cos(angle);
                                const speedY = baseSpeed * Math.sin(angle);

                                const isGhostKnight = gameState.player1.buffData.ghostknight;
                                const isHealingArrow = gameState.player1.buffData.healingArrow;
                                const isSuperCrossbow = gameState.player1.buffData.superCrossbow;
                                const projectile = {
                                    x: projectileX,
                                    y: projectileY,
                                    speedX: speedX,
                                    speedY: speedY,
                                    owner: 'player1',
                                    color: isGhostKnight ? '#FFD700' : gameState.player1.color, // 魅影骑士长矛用金色
                                    damage: damage,
                                    direction: gameState.player1.direction,
                                    isStarMessenger: isStarMessenger,
                                    isCrit: isCrit // 标记是否暴击
                                };

                                // 添加箭头颜色
                                if (isHealingArrow) {
                                    projectile.arrowHeadColor = '#00FF00'; // 绿色箭头
                                } else if (isSuperCrossbow) {
                                    projectile.arrowHeadColor = '#FFD700'; // 金色箭头
                                }

                                // 如果是魅影骑士，添加长矛属性
                                if (isGhostKnight) {
                                    const spearType = gameState.player1.spearType || 'fire';
                                    projectile.isSpear = true;
                                    projectile.spearType = spearType;
                                    // 如果是飞燕巨龙觉醒buff，添加飞龙球属性
                                    if (gameState.player1.buffData.flyingDragon) {
                                        projectile.isFlyingDragonBall = true;
                                        projectile.size = PROJECTILE_SIZE * 2; // 碰撞范围增大一倍
                                    }
                                }

                                gameState.projectiles.push(projectile);
                            }

                            gameState.player1.energy -= attackEnergyCost;
                            gameState.player1.lastAttackTime = currentTime;

                            // 检查是否有攻击后加速效果
                            if (gameState.player1.buffData.attackBoost) {
                                gameState.player1.buffData.attackBoost.active = true;
                                gameState.player1.buffData.attackBoost.startTime = currentTime;
                            }
                        }
                    } else if (gameState.player1.buffData.ironfist) {
                        // 铁拳宗师 - 近战连击拳
                        const punchRange = gameState.player1.buffData.punchRange || 130;
                        const punchInterval = 250;
                        const finalPunchMultiplier = gameState.player1.buffData.finalPunchMultiplier || 2;
                        const knockbackDistance = gameState.player1.buffData.knockbackDistance || 100;
                        const energyOnHit = gameState.player1.buffData.energyOnHit || 5;
                        const fistEffectDuration = 150;
                        const localCritRate = (gameState.player1.buffData.critRate || 0) + (gameState.player1.randomBuffCritRateBonus || 0);
                        const localCritMultiplier = gameState.player1.buffData.critMultiplier || 2;
                        let localDamage = baseDamage * (gameState.player1.randomBuffDamageMultiplier || 1);
                        localDamage += gameState.player1.randomBuffDamageBonus || 0;

                        if (!gameState.player1.isPunching) {
                            gameState.player1.isPunching = true;
                            gameState.player1.punchPhase = 0;
                            gameState.player1.punchStartTime = Date.now();
                            gameState.player1.punchPhaseHits = new Set();
                            gameState.player1.punchFistSpawned = false;
                            gameState.player1.energy -= attackEnergyCost;
                            gameState.player1.lastAttackTime = currentTime;

                            const performPunch = () => {
                                try {
                                    // 先检查必要条件
                                    if (!gameState.gameActive || !gameState.player1.isAlive) {
                                        gameState.player1.isPunching = false;
                                        gameState.player1.punchPhase = 0;
                                        gameState.player1.punchProgress = 0;
                                        return;
                                    }

                                    const phase = gameState.player1.punchPhase;
                                    const phaseElapsed = Date.now() - gameState.player1.punchStartTime;
                                    const isFinalPunch = (phase === 4);
                                    const punchDuration = punchInterval;
                                    const progress = Math.min(phaseElapsed / punchDuration, 1);
                                    gameState.player1.punchProgress = progress;

                                    // 每拳的伤害判定 - 在进度0.3到0.7之间触发一次
                                    const currentDamage = isFinalPunch ? localDamage * finalPunchMultiplier : localDamage;
                                    const target = gameState.player2;
                                    if (target.isAlive && progress >= 0.3 && progress <= 0.7 && !gameState.player1.punchPhaseHits.has(phase)) {
                                        const dx = target.x - gameState.player1.x;
                                        const dy = target.y - gameState.player1.y;
                                        const distance = Math.sqrt(dx * dx + dy * dy);
                                        const inRange = distance <= punchRange && 
                                                        ((gameState.player1.direction > 0 && dx > 0) || 
                                                         (gameState.player1.direction < 0 && dx < 0));

                                        if (inRange) {
                                            let actualDamage = currentDamage;
                                            let isCrit = Math.random() < localCritRate;

                                            // 检查金盾战神防御形态
                                            const isGoldShieldDefense = target.buffData.goldshield &&
                                                                       target.form === 'defense' &&
                                                                       gameState.keysPressed.has('KeyN');

                                            if (isGoldShieldDefense) {
                                                // 金盾战神防御形态：反弹1倍伤害给攻击者（铁拳宗师），自身只受到0.4倍伤害
                                                const reflectDamage = currentDamage * 1;
                                                gameState.player1.health -= reflectDamage;
                                                showFloatingNumber(gameState.player1.x, gameState.player1.y, `反弹${Math.round(reflectDamage)}`, '#8B4513', 'left');

                                                // 金盾战神自身只受到0.4倍伤害（先计算伤害减免，再扣护盾，最后扣血）
                                                const baseSelfDamage = calculateBaseDamage('player2', currentDamage * 0.4, 'player1');
                                                const shieldResult = applyShieldAbsorption(target, baseSelfDamage);
                                                // 显示护盾吸收的白色浮动数字
                                                if (shieldResult.shieldDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `护盾${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                                                }
                                                target.health -= shieldResult.healthDamage;
                                                if (shieldResult.healthDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `-${Math.round(shieldResult.healthDamage)}`, '#ff0000', gameState.player1.direction > 0 ? 'left' : 'right');
                                                }

                                                showMessage(`金盾战神反弹！反弹伤害:${Math.round(reflectDamage)}`, '#FFD700');
                                                gameState.player1.punchPhaseHits.add(phase);
                                            } else {
                                                // 计算基础伤害（包括防御力、免伤率等）
                                                actualDamage = calculateBaseDamage('player2', actualDamage, 'player1');
                                                // 暴击伤害 = 基础伤害 * 暴击倍率
                                                if (isCrit) {
                                                    actualDamage *= localCritMultiplier;
                                                }
                                                // 护盾吸收：先扣除护盾再扣除生命值
                                                const shieldResult = applyShieldAbsorption(target, actualDamage);
                                                actualDamage = shieldResult.healthDamage;
                                                target.health -= actualDamage;
                                                gameState.player1.punchPhaseHits.add(phase);

                                                // 显示护盾吸收的白色浮动数字
                                                if (shieldResult.shieldDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `护盾${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                                                }
                                                if (actualDamage > 0) {
                                                    // 钢铁之躯：每命中一拳回复10点生命值
                                                    const steelBodyHealOnHit = gameState.player1.buffData.steelBodyHealOnHit || 0;
                                                    if (steelBodyHealOnHit > 0) {
                                                        gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + steelBodyHealOnHit);
                                                        showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${steelBodyHealOnHit}`, '#00FF00', 'right', false);
                                                    }
                                                    // 铁拳宗师基础：每命中一拳回复能量
                                                    gameState.player1.energy = Math.min(gameState.player1.maxEnergy, gameState.player1.energy + energyOnHit);
                                                    showFloatingNumber(target.x, target.y, `-${Math.round(actualDamage)}`, '#ff0000', gameState.player1.direction > 0 ? 'left' : 'right', isCrit);
                                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${energyOnHit}`, '#87CEEB', 'right', false);
                                                }

                                                // 第5拳击退
                                                if (isFinalPunch) {
                                                    const knockbackDir = gameState.player1.direction;
                                                    const knockbackDist = knockbackDistance;
                                                    const knockbackStun = 500;
                                                    const newX = target.x + knockbackDir * knockbackDist;
                                                    const minX = PLAYER_SIZE * 1.5;
                                                    const maxX = canvas.width - PLAYER_SIZE * 1.5;

                                                    if ((knockbackDir > 0 && newX >= maxX) || (knockbackDir < 0 && newX <= minX)) {
                                                        target.x = newX > maxX ? maxX : minX;
                                                        target.stunned = true;
                                                        target.stunEndTime = Date.now() + knockbackStun;
                                                        showMessage('玩家二被眩晕！', '#ff0000');
                                                    } else {
                                                        target.x = Math.max(minX, Math.min(maxX, newX));
                                                    }
                                                }

                                                if (isCrit) {
                                                    showMessage('玩家二受到暴击！', '#FFD700');
                                                }
                                            }
                                        }
                                    }

                                    checkSafetyMechanism(gameState.player2, gameState.player1);

                                    // 产生拳套特效
                                    if (progress > 0.6 && !gameState.player1.punchFistSpawned) {
                                        gameState.player1.punchFistSpawned = true;
                                        const fistOffsetY = isFinalPunch ? 0 : ((phase % 2 === 0) ? -PLAYER_SIZE * 0.3 : PLAYER_SIZE * 0.2);
                                        const fistX = gameState.player1.x + gameState.player1.direction * punchRange * (isFinalPunch ? 1 : 0.8);
                                        const fistY = gameState.player1.y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5;
                                        createIronFistEffect(gameState.player1.x, gameState.player1.y - PLAYER_SIZE * 0.5, fistX, fistY, gameState.player1.color, fistEffectDuration, gameState.player1.direction, isFinalPunch);

                                        // 火星大力拳觉醒buff：第5拳向前发射一个大拳头（速度20，2倍大小）
                                        if (gameState.player1.buffData.marsFist && isFinalPunch) {
                                            const fistProjectileX = gameState.player1.x + gameState.player1.direction * PLAYER_SIZE * 1.5;
                                            const fistProjectileY = gameState.player1.y - PLAYER_SIZE * 0.5;
                                            const fistProjectileSpeed = 20; // 速度20

                                            gameState.projectiles.push({
                                                x: fistProjectileX,
                                                y: fistProjectileY,
                                                speedX: gameState.player1.direction * fistProjectileSpeed,
                                                speedY: 0,
                                                owner: 'player1',
                                                color: gameState.player1.color,
                                                damage: currentDamage,
                                                isCrit: Math.random() < localCritRate,
                                                isMarsFist: true, // 标记为火星大力拳特殊子弹
                                                size: PROJECTILE_SIZE * 2, // 2倍大小
                                                collisionSize: PROJECTILE_SIZE * 2 // 碰撞检测范围也为2倍
                                            });
                                        }
                                    }

                                    // 动画控制
                                    if (progress < 1) {
                                        setTimeout(performPunch, 16);
                                    } else {
                                        if (phase < 4) {
                                            gameState.player1.punchPhase++;
                                            gameState.player1.punchStartTime = Date.now();
                                            gameState.player1.punchProgress = 0;
                                            gameState.player1.punchFistSpawned = false;
                                            gameState.player1.punchPhaseHits.clear();
                                            setTimeout(performPunch, 16);
                                        } else {
                                            gameState.player1.isPunching = false;
                                            gameState.player1.punchPhase = 0;
                                            gameState.player1.punchProgress = 0;
                                            gameState.player1.punchFistSpawned = false;
                                            gameState.player1.punchPhaseHits.clear();
                                        }
                                    }
                                } catch (e) {
                                    console.error('铁拳宗师攻击错误:', e);
                                    gameState.player1.isPunching = false;
                                    gameState.player1.punchPhase = 0;
                                    gameState.player1.punchProgress = 0;
                                    gameState.player1.punchFistSpawned = false;
                                }
                            };

                            setTimeout(performPunch, 10);
                        }
                    } else {
                        // 单发子弹
                        const projectileX = gameState.player1.x + (gameState.player1.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player1.y;
                        const baseSpeed = (gameState.player1.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player1.buffData.starMessenger;

                        gameState.projectiles.push({
                            x: projectileX,
                            y: projectileY,
                            speedX: gameState.player1.direction * baseSpeed,
                            speedY: 0,
                            owner: 'player1',
                            color: gameState.player1.color,
                            damage: damage,
                            isStarMessenger: isStarMessenger,
                            isCrit: isCrit // 标记是否暴击
                        });

                        gameState.player1.energy -= attackEnergyCost;
                        gameState.player1.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player1.buffData.attackBoost) {
                            gameState.player1.buffData.attackBoost.active = true;
                            gameState.player1.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                }
            }
            
            // 处理玩家一回复
            if (gameState.keysPressed.has('KeyG')) {
                const healCooldown = gameState.player1.buffData.healCooldown || INITIAL_VALUES.healCooldown;
                const healEnergyCost = gameState.player1.buffData.healEnergyCost || INITIAL_VALUES.healEnergyCost;
                const healAmount = gameState.player1.buffData.healAmount || INITIAL_VALUES.healAmount;
                
                if (gameState.player1.energy >= healEnergyCost &&
                    gameState.player1.health < gameState.player1.maxHealth &&
                    currentTime - gameState.player1.lastHealTime > healCooldown) {

                    const actualHealAmount = Math.min(healAmount, gameState.player1.maxHealth - gameState.player1.health);
                    gameState.player1.health = Math.min(gameState.player1.maxHealth,
                                                      gameState.player1.health + healAmount);
                    gameState.player1.totalHealed += actualHealAmount;
                    gameState.player1.energy -= healEnergyCost;
                    gameState.player1.lastHealTime = currentTime;

                    gameState.healEffects.push({
                        x: gameState.player1.x,
                        y: gameState.player1.y,
                        radius: PLAYER_SIZE * 2,
                        color: '#2ecc71',
                        startTime: currentTime,
                        duration: 1000
                    });

                    // 显示绿色回复数字在玩家一右侧
                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${healAmount}`, '#00FF00', 'right');

                    // 检查是否有回复后加速效果（不死战士）
                    if (gameState.player1.buffData.healBoost) {
                        gameState.player1.buffData.healBoost.active = true;
                        gameState.player1.buffData.healBoost.startTime = currentTime;
                    }
                }
            }
            
            // 处理玩家二攻击
            if (gameState.keysPressed.has('KeyN') && !player2Stunned) {
                const baseAttackCooldown = gameState.player2.buffData.attackCooldown || INITIAL_VALUES.attackCooldown;
                const attackCooldown = baseAttackCooldown * (gameState.player2.randomBuffAttackCooldownMultiplier || 1);
                const attackEnergyCost = gameState.player2.buffData.attackEnergyCost || INITIAL_VALUES.attackEnergyCost;
                
                // 铁拳宗师：攻击期间不接受新的攻击指令，防止动作中断
                if (gameState.player2.buffData.ironfist && gameState.player2.isPunching) {
                    // 正在攻击中，忽略新的攻击输入
                } else if (gameState.player2.energy >= attackEnergyCost && 
                    currentTime - gameState.player2.lastAttackTime > attackCooldown) {
                    
                    const baseDamage = gameState.player2.buffData.attackDamage || INITIAL_VALUES.attackDamage;
                    let damage = baseDamage * (gameState.player2.randomBuffDamageMultiplier || 1);
                    damage += gameState.player2.randomBuffDamageBonus || 0;

                    // 检查暴击（暴击倍率将在命中时应用）
                    const critRate = (gameState.player2.buffData.critRate || 0) + (gameState.player2.randomBuffCritRateBonus || 0);
                    const critMultiplier = gameState.player2.buffData.critMultiplier || 2;
                    const isCrit = Math.random() < critRate;

                    // 检查是否是金盾战神攻击
                    if (gameState.player2.buffData.goldshield) {
                        const isAttackForm = gameState.player2.form === 'attack';
                        const isFlyingShieldWarrior = gameState.player2.buffData.flyingShieldWarrior;
                        const isStarMessenger = gameState.player2.buffData.starMessenger;

                        if (isAttackForm && isFlyingShieldWarrior) {
                            // 飞盾战士：向4个方向发射金色小盾牌（角度为2°, 6°, -2°, -6°）
                            const shieldAngles = gameState.player2.buffData.shieldAngles || [2, 6, -2, -6];
                            const shieldSize = PROJECTILE_SIZE * 2.5;
                            const shieldStartX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);

                            shieldAngles.forEach(angle => {
                                const angleRad = angle * Math.PI / 180;
                                const baseAngle = gameState.player2.direction === 1 ? 0 : Math.PI;
                                const finalAngle = baseAngle + angleRad;

                                const speedX = Math.cos(finalAngle) * 8;
                                const speedY = Math.sin(finalAngle) * 8;

                                // 使用buffData.attackDamage（已包含+20%伤害）
                                let shieldDamage = gameState.player2.buffData.attackDamage || 60;
                                // 应用随机buff伤害加成
                                shieldDamage *= gameState.player2.randomBuffDamageMultiplier || 1;
                                shieldDamage += gameState.player2.randomBuffDamageBonus || 0;

                                gameState.projectiles.push({
                                    x: shieldStartX,
                                    y: gameState.player2.y,
                                    startX: shieldStartX,
                                    startY: gameState.player2.y,
                                    targetX: shieldStartX + Math.cos(finalAngle) * 700,
                                    targetY: gameState.player2.y + Math.sin(finalAngle) * 700,
                                    speedX: speedX,
                                    speedY: speedY,
                                    owner: 'player2',
                                    ownerId: 2,
                                    color: '#FFD700',
                                    damage: shieldDamage,
                                    isGoldShield: true,
                                    isStarMessenger: isStarMessenger,
                                    phase: 'out',
                                    stayStartTime: 0,
                                    hitTargets: new Set(),
                                    size: shieldSize,
                                    hasReturned: false,
                                    isCrit: isCrit,
                                    critMultiplier: critMultiplier
                                });
                            });

                            // 攻击后获得0.8s加速(移速+60)
                            gameState.player2.attackBoostActive = true;
                            gameState.player2.attackBoostStartTime = currentTime;
                        } else if (isAttackForm) {
                            // 攻击形态：发射金色小盾牌
                            const shieldStartX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                            const shieldTargetX = gameState.player2.x + (gameState.player2.direction * 700);
                            const shieldSize = PROJECTILE_SIZE * 2.5; // 2.5倍普通子弹大小
                            
                            // 攻击形态金色盾牌伤害80，应用随机buff加成
                            let attackShieldDamage = 80;
                            attackShieldDamage *= gameState.player2.randomBuffDamageMultiplier || 1;
                            attackShieldDamage += gameState.player2.randomBuffDamageBonus || 0;

                            gameState.projectiles.push({
                                x: shieldStartX,
                                y: gameState.player2.y,
                                startX: shieldStartX,
                                startY: gameState.player2.y,
                                targetX: shieldTargetX,
                                speedX: gameState.player2.direction * 8,
                                speedY: 0,
                                owner: 'player2',
                                ownerId: 2,
                                color: '#FFD700',
                                damage: attackShieldDamage, // 攻击形态金色盾牌伤害80
                                isGoldShield: true,
                                isStarMessenger: isStarMessenger,
                                phase: 'out', // 'out'表示飞出, 'stay'表示停留, 'return'表示返回
                                stayStartTime: 0,
                                hitTargets: new Set(),
                                size: shieldSize,
                                hasReturned: false, // 是否已反弹过
                                isCrit: isCrit,
                                critMultiplier: critMultiplier
                            });

                            // 攻击后获得0.8s加速(移速+60)
                            gameState.player2.attackBoostActive = true;
                            gameState.player2.attackBoostStartTime = currentTime;
                        } else {
                            // 防御形态：发射普通子弹
                            // 防御形态普通子弹伤害60，应用随机buff加成
                            let defenseNormalDamage = 60;
                            defenseNormalDamage *= gameState.player2.randomBuffDamageMultiplier || 1;
                            defenseNormalDamage += gameState.player2.randomBuffDamageBonus || 0;
                            
                            gameState.projectiles.push({
                                x: gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5),
                                y: gameState.player2.y,
                                speedX: gameState.player2.direction * 10,
                                speedY: 0,
                                owner: 'player2',
                                color: gameState.player2.color,
                                damage: defenseNormalDamage, // 防御形态普通子弹伤害60
                                isStarMessenger: isStarMessenger,
                                isCrit: isCrit,
                                critMultiplier: critMultiplier
                            });
                        }

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;
                    }
                    // 检查是否是炸弹兵攻击
                    else if (gameState.player2.buffData.bomber) {
                        const isThrowForm = gameState.player2.form === 'throw';
                        
                        // 获取对应形态的攻击冷却时间（应用随机buff）
                        const bombAttackCooldown = isThrowForm ? 
                            (gameState.player2.buffData.attackCooldown || 600) : 
                            (gameState.player2.buffData.placeAttackCooldown || 800);
                        const finalAttackCooldown = bombAttackCooldown * (gameState.player2.randomBuffAttackCooldownMultiplier || 1);
                        
                        if (gameState.player2.energy >= attackEnergyCost && 
                            currentTime - gameState.player2.lastAttackTime > finalAttackCooldown) {
                            
                            if (isThrowForm) {
                                // 投掷模式：投掷抛物线炸弹
                                const bombStartX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                                const bombStartY = gameState.player2.y - PLAYER_SIZE * 0.5;
                                const maxDistance = 800; // 飞行800像素
                                const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 8;
                                
                                // 检查是否有连环炸弹觉醒buff
                                const chainBombCount = gameState.player2.buffData.chainBomb ? 
                                    (gameState.player2.buffData.chainBombCount || 2) : 1;
                                const chainBombInterval = gameState.player2.buffData.chainBombInterval || 150;
                                const chainBombMultiplier = gameState.player2.buffData.chainBombDamageMultiplier || 1;
                                const chainBombHeal = gameState.player2.buffData.chainBombHealOnHit || 0;
                                
                                for (let i = 0; i < chainBombCount; i++) {
                                    setTimeout(() => {
                                        if (!gameState.gameActive) return;
                                        gameState.thrownBombs.push({
                                            x: bombStartX,
                                            y: bombStartY,
                                            startX: bombStartX,
                                            startY: bombStartY,
                                            targetX: bombStartX + gameState.player2.direction * maxDistance,
                                            speedX: gameState.player2.direction * baseSpeed,
                                            owner: 'player2',
                                            ownerId: 2,
                                            color: gameState.player2.color,
                                            collisionDamage: Math.floor((gameState.player2.buffData.attackDamage || 50) * chainBombMultiplier),
                                            explosionDamage: Math.floor((gameState.player2.buffData.throwExplosionDamage || 80) * chainBombMultiplier),
                                            explosionRadius: 100,
                                            hasCollided: false,
                                            time: 0,
                                            maxTime: 60,
                                            chainBombHeal: chainBombHeal // 炸到敌方回复生命值
                                        });
                                    }, i * chainBombInterval);
                                }
                            } else {
                                // 放置模式：放置定时炸弹
                                // 检查是否有定时爆破觉醒buff
                                const hasTimedBlast = gameState.player2.buffData.timedBlast;
                                const countdown = hasTimedBlast ? 
                                    (gameState.player2.buffData.timedBlastCountdown || 1500) : 2000;
                                const explosionRadius = hasTimedBlast ? 
                                    (gameState.player2.buffData.timedBlastRadius || 220) : 130;
                                const energyDrain = hasTimedBlast ? 
                                    (gameState.player2.buffData.timedBlastEnergyDrain || 90) : 
                                    (gameState.player2.buffData.placeEnergyDrain || 30);
                                
                                gameState.placedBombs.push({
                                    x: gameState.player2.x,
                                    y: gameState.player2.y + PLAYER_SIZE * 0.5, // 在脚下
                                    owner: 'player2',
                                    ownerId: 2,
                                    color: gameState.player2.color,
                                    explosionDamage: gameState.player2.buffData.placeExplosionDamage || 110,
                                    energyDrain: energyDrain,
                                    explosionRadius: explosionRadius,
                                    countdown: countdown,
                                    startTime: currentTime,
                                    hasExploded: false,
                                    timedBlast: hasTimedBlast // 标记是否为定时爆破模式
                                });
                            }
                            
                            gameState.player2.energy -= attackEnergyCost;
                            gameState.player2.lastAttackTime = currentTime;
                            
                            // 攻击后加速
                            if (gameState.player2.buffData.attackBoost) {
                                gameState.player2.buffData.attackBoost.active = true;
                                gameState.player2.buffData.attackBoost.startTime = currentTime;
                            }
                        }
                    }
                    // 检查是否是回旋镖投手攻击
                    else if (gameState.player2.buffData.boomerang) {
                        // 回旋镖攻击：发射回旋镖，以弧形轨迹飞出，离自己一定距离后直线飞回自身位置
                        const boomerangCount = gameState.player2.buffData.boomerangCount || 1;
                        const boomerangDelay = gameState.player2.buffData.boomerangDelay || 0;
                        const maxDistance = gameState.player2.buffData.boomerangMaxDistance || 650;
                        const arcTrajectory = gameState.player2.buffData.arcTrajectory || false;
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 0.4) * 20;
                        const isStarMessenger = gameState.player2.buffData.starMessenger;

                        // 发射回旋镖的函数
                        const fireBoomerang = (index) => {
                            const boomerangStartX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                            const boomerangStartY = gameState.player2.y;
                            const targetX = gameState.player2.x + (gameState.player2.direction * maxDistance);

                            gameState.projectiles.push({
                                x: boomerangStartX,
                                y: boomerangStartY,
                                startX: boomerangStartX,
                                startY: boomerangStartY,
                                targetX: targetX,
                                targetY: boomerangStartY,
                                speedX: gameState.player2.direction * baseSpeed,
                                speedY: 0,
                                owner: 'player2',
                                ownerId: 2,
                                color: gameState.player2.color,
                                damage: damage,
                                isBoomerang: true,
                                isStarMessenger: isStarMessenger,
                                phase: 'out', // 'out'表示飞出，'in'表示飞回
                                hitTargets: new Set(), // 记录已击中的目标
                                arcTrajectory: arcTrajectory,
                                arcPhase: 0, // 弧形轨迹相位
                                arcAmplitude: index === 0 ? 0 : (index === 1 ? 80 : -80), // 三个回旋镖的弧度不同
                                isCrit: isCrit // 标记是否暴击
                            });
                        };

                        // 发射第一个回旋镖
                        fireBoomerang(0);

                        // 延迟发射后续回旋镖
                        for (let i = 1; i < boomerangCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    fireBoomerang(i);
                                }
                            }, boomerangDelay * i);
                        }

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 攻击后加速
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是火箭弹手（机关枪手觉醒）
                    else if (gameState.player2.buffData.rocketGunner) {
                        const projectileX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player2.y;
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 10;
                        const rocketDamage = gameState.player2.buffData.rocketDamage || 200;
                        const rocketExplodeDistance = gameState.player2.buffData.rocketExplodeDistance || 600;
                        const smallRocketDamage = gameState.player2.buffData.smallRocketDamage || 70;
                        
                        // 应用增伤效果（如增伤神力）
                        const damageMultiplier = gameState.player2.randomBuffDamageMultiplier || 1;

                        gameState.projectiles.push({
                            x: projectileX,
                            y: projectileY,
                            speedX: gameState.player2.direction * baseSpeed,
                            speedY: 0,
                            owner: 'player2',
                            color: gameState.player2.color,
                            damage: rocketDamage * damageMultiplier, // 大火箭弹伤害（支持增伤）
                            isRocket: true, // 标记为火箭弹
                            explosionDistance: rocketExplodeDistance, // 爆炸距离
                            traveledDistance: 0, // 已移动距离
                            startX: projectileX, // 记录起始位置
                            smallRocketDamage: smallRocketDamage * damageMultiplier // 小火箭弹伤害（支持增伤）
                        });

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是激光剑攻击（暗影杀手）
                    else if (gameState.player2.buffData.laserSword) {
                        // 激光剑攻击
                        gameState.player2.laserSwordActive = true;
                        gameState.player2.laserSwordStartTime = currentTime;
                        gameState.player2.laserSwordHitPlayers.clear();

                        // 0.5秒后结束激光剑攻击
                        setTimeout(() => {
                            if (gameState.gameActive) {
                                gameState.player2.laserSwordActive = false;
                            }
                        }, 500);

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是连发子弹（机关枪手）
                    else if (gameState.player2.buffData.burstShot && gameState.player2.buffData.burstCount && gameState.player2.buffData.burstDelay) {
                        const projectileX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player2.y;
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 10;
                        const burstCount = gameState.player2.buffData.burstCount || 3;
                        const burstDelay = gameState.player2.buffData.burstDelay || 200;

                        // 连发子弹：不同时发射，每颗间隔指定时间
                        for (let i = 0; i < burstCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    const delayedX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                                    const delayedY = gameState.player2.y;
                                    gameState.projectiles.push({
                                        x: delayedX,
                                        y: delayedY,
                                        speedX: gameState.player2.direction * baseSpeed,
                                        speedY: 0,
                                        owner: 'player2',
                                        color: gameState.player2.color,
                                        damage: damage,
                                        isCrit: isCrit // 标记是否暴击
                                    });
                                }
                            }, i * burstDelay);
                        }

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    } else if (gameState.player2.buffData.ironfist) {
                        // 铁拳宗师 - 近战连击拳
                        const punchRange = gameState.player2.buffData.punchRange || 130;
                        const punchInterval = 250;
                        const finalPunchMultiplier = gameState.player2.buffData.finalPunchMultiplier || 2;
                        const knockbackDistance = gameState.player2.buffData.knockbackDistance || 100;
                        const energyOnHit = gameState.player2.buffData.energyOnHit || 5;
                        const fistEffectDuration = 150;
                        const localCritRate = (gameState.player2.buffData.critRate || 0) + (gameState.player2.randomBuffCritRateBonus || 0);
                        const localCritMultiplier = gameState.player2.buffData.critMultiplier || 2;
                        let localDamage = baseDamage * (gameState.player2.randomBuffDamageMultiplier || 1);
                        localDamage += gameState.player2.randomBuffDamageBonus || 0;

                        if (!gameState.player2.isPunching) {
                            gameState.player2.isPunching = true;
                            gameState.player2.punchPhase = 0;
                            gameState.player2.punchStartTime = Date.now();
                            gameState.player2.punchPhaseHits = new Set();
                            gameState.player2.punchFistSpawned = false;
                            gameState.player2.energy -= attackEnergyCost;
                            gameState.player2.lastAttackTime = currentTime;

                            const performPunch = () => {
                                try {
                                    // 先检查必要条件
                                    if (!gameState.gameActive || !gameState.player2.isAlive) {
                                        gameState.player2.isPunching = false;
                                        gameState.player2.punchPhase = 0;
                                        gameState.player2.punchProgress = 0;
                                        return;
                                    }

                                    const phase = gameState.player2.punchPhase;
                                    const phaseElapsed = Date.now() - gameState.player2.punchStartTime;
                                    const isFinalPunch = (phase === 4);
                                    const punchDuration = punchInterval;
                                    const progress = Math.min(phaseElapsed / punchDuration, 1);
                                    gameState.player2.punchProgress = progress;

                                    // 每拳的伤害判定 - 在进度0.3到0.7之间触发一次
                                    const currentDamage = isFinalPunch ? localDamage * finalPunchMultiplier : localDamage;
                                    const target = gameState.player1;
                                    if (target.isAlive && progress >= 0.3 && progress <= 0.7 && !gameState.player2.punchPhaseHits.has(phase)) {
                                        const dx = target.x - gameState.player2.x;
                                        const dy = target.y - gameState.player2.y;
                                        const distance = Math.sqrt(dx * dx + dy * dy);
                                        const inRange = distance <= punchRange &&
                                                        ((gameState.player2.direction > 0 && dx > 0) ||
                                                         (gameState.player2.direction < 0 && dx < 0));

                                        if (inRange) {
                                            let actualDamage = currentDamage;
                                            let isCrit = Math.random() < localCritRate;

                                            // 检查金盾战神防御形态
                                            const isGoldShieldDefense = target.buffData.goldshield &&
                                                                       target.form === 'defense' &&
                                                                       gameState.keysPressed.has('KeyF');

                                            if (isGoldShieldDefense) {
                                                // 金盾战神防御形态：反弹1倍伤害给攻击者（铁拳宗师），自身只受到0.4倍伤害
                                                const reflectDamage = currentDamage * 1;
                                                gameState.player2.health -= reflectDamage;
                                                showFloatingNumber(gameState.player2.x, gameState.player2.y, `反弹${Math.round(reflectDamage)}`, '#8B4513', 'left');

                                                // 金盾战神自身只受到0.4倍伤害（先计算伤害减免，再扣护盾，最后扣血）
                                                const baseSelfDamage = calculateBaseDamage('player1', currentDamage * 0.4, 'player2');
                                                const shieldResult = applyShieldAbsorption(target, baseSelfDamage);
                                                // 显示护盾吸收的白色浮动数字
                                                if (shieldResult.shieldDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `护盾${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                                                }
                                                target.health -= shieldResult.healthDamage;
                                                if (shieldResult.healthDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `-${Math.round(shieldResult.healthDamage)}`, '#ff0000', gameState.player2.direction > 0 ? 'left' : 'right');
                                                }

                                                showMessage(`金盾战神反弹！反弹伤害:${Math.round(reflectDamage)}`, '#FFD700');
                                                gameState.player2.punchPhaseHits.add(phase);
                                            } else {
                                                // 计算基础伤害（包括防御力、免伤率等）
                                                actualDamage = calculateBaseDamage('player1', actualDamage, 'player2');
                                                // 暴击伤害 = 基础伤害 * 暴击倍率
                                                if (isCrit) {
                                                    actualDamage *= localCritMultiplier;
                                                }
                                                // 护盾吸收：先扣除护盾再扣除生命值
                                                const shieldResult = applyShieldAbsorption(target, actualDamage);
                                                actualDamage = shieldResult.healthDamage;
                                                target.health -= actualDamage;
                                                gameState.player2.punchPhaseHits.add(phase);

                                                // 显示护盾吸收的白色浮动数字
                                                if (shieldResult.shieldDamage > 0) {
                                                    showFloatingNumber(target.x, target.y, `护盾${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                                                }
                                                if (actualDamage > 0) {
                                                    // 钢铁之躯：每命中一拳回复10点生命值
                                                    const steelBodyHealOnHit = gameState.player2.buffData.steelBodyHealOnHit || 0;
                                                    if (steelBodyHealOnHit > 0) {
                                                        gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + steelBodyHealOnHit);
                                                        showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${steelBodyHealOnHit}`, '#00FF00', 'right', false);
                                                    }
                                                    // 铁拳宗师基础：每命中一拳回复能量
                                                    gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + energyOnHit);
                                                    showFloatingNumber(target.x, target.y, `-${Math.round(actualDamage)}`, '#ff0000', gameState.player2.direction > 0 ? 'left' : 'right', isCrit);
                                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${energyOnHit}`, '#87CEEB', 'right', false);
                                                }

                                                // 第5拳击退
                                                if (isFinalPunch) {
                                                    const knockbackDir = gameState.player2.direction;
                                                    const knockbackDist = knockbackDistance;
                                                    const knockbackStun = 500;
                                                    const newX = target.x + knockbackDir * knockbackDist;
                                                    const minX = PLAYER_SIZE * 1.5;
                                                    const maxX = canvas.width - PLAYER_SIZE * 1.5;

                                                    if ((knockbackDir > 0 && newX >= maxX) || (knockbackDir < 0 && newX <= minX)) {
                                                        target.x = newX > maxX ? maxX : minX;
                                                        target.stunned = true;
                                                        target.stunEndTime = Date.now() + knockbackStun;
                                                        showMessage('玩家一被眩晕！', '#ff0000');
                                                    } else {
                                                        target.x = Math.max(minX, Math.min(maxX, newX));
                                                    }
                                                }

                                                if (isCrit) {
                                                    showMessage('玩家一受到暴击！', '#FFD700');
                                                }
                                            }
                                        }
                                    }

                                    checkSafetyMechanism(gameState.player1, gameState.player2);

                                    // 产生拳套特效
                                    if (progress > 0.6 && !gameState.player2.punchFistSpawned) {
                                        gameState.player2.punchFistSpawned = true;
                                        const fistOffsetY = isFinalPunch ? 0 : ((phase % 2 === 0) ? -PLAYER_SIZE * 0.3 : PLAYER_SIZE * 0.2);
                                        const fistX = gameState.player2.x + gameState.player2.direction * punchRange * (isFinalPunch ? 1 : 0.8);
                                        const fistY = gameState.player2.y - PLAYER_SIZE * 0.5 - fistOffsetY * 0.5;
                                        createIronFistEffect(gameState.player2.x, gameState.player2.y - PLAYER_SIZE * 0.5, fistX, fistY, gameState.player2.color, fistEffectDuration, gameState.player2.direction, isFinalPunch);

                                        // 火星大力拳觉醒buff：第5拳向前发射一个大拳头（速度20，2倍大小）
                                        if (gameState.player2.buffData.marsFist && isFinalPunch) {
                                            const fistProjectileX = gameState.player2.x + gameState.player2.direction * PLAYER_SIZE * 1.5;
                                            const fistProjectileY = gameState.player2.y - PLAYER_SIZE * 0.5;
                                            const fistProjectileSpeed = 20; // 速度20

                                            gameState.projectiles.push({
                                                x: fistProjectileX,
                                                y: fistProjectileY,
                                                speedX: gameState.player2.direction * fistProjectileSpeed,
                                                speedY: 0,
                                                owner: 'player2',
                                                color: gameState.player2.color,
                                                damage: currentDamage,
                                                isCrit: Math.random() < localCritRate,
                                                isMarsFist: true, // 标记为火星大力拳特殊子弹
                                                size: PROJECTILE_SIZE * 2, // 2倍大小
                                                collisionSize: PROJECTILE_SIZE * 2 // 碰撞检测范围也为2倍
                                            });
                                        }
                                    }

                                    // 动画控制
                                    if (progress < 1) {
                                        setTimeout(performPunch, 16);
                                    } else {
                                        if (phase < 4) {
                                            gameState.player2.punchPhase++;
                                            gameState.player2.punchStartTime = Date.now();
                                            gameState.player2.punchProgress = 0;
                                            gameState.player2.punchFistSpawned = false;
                                            gameState.player2.punchPhaseHits.clear();
                                            setTimeout(performPunch, 16);
                                        } else {
                                            gameState.player2.isPunching = false;
                                            gameState.player2.punchPhase = 0;
                                            gameState.player2.punchProgress = 0;
                                            gameState.player2.punchFistSpawned = false;
                                            gameState.player2.punchPhaseHits.clear();
                                        }
                                    }
                                } catch (e) {
                                    console.error('铁拳宗师攻击错误:', e);
                                    gameState.player2.isPunching = false;
                                    gameState.player2.punchPhase = 0;
                                    gameState.player2.punchProgress = 0;
                                    gameState.player2.punchFistSpawned = false;
                                }
                            };

                            setTimeout(performPunch, 10);
                        }
                    }
                    // 检查是否是阿弥陀佛攻击
                    else if (gameState.player2.buffData.amitabha) {
                        const radius = gameState.player2.buffData.amitabhaRadius || 100;
                        const damage = gameState.player2.buffData.amitabhaDamage || 50;
                        const duration = gameState.player2.buffData.amitabhaDuration || 1000;

                        // 创建光圈效果
                        gameState.amitabhaCircles.push({
                            x: gameState.player2.x,
                            y: gameState.player2.y,
                            radius: radius,
                            damage: damage,
                            owner: 'player2',
                            ownerId: 2,
                            startTime: currentTime,
                            duration: duration,
                            hitTargets: new Set()
                        });

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;
                    }
                    // 检查是否是激光攻击（行星飞船）
                    else if (gameState.player2.buffData.laser) {
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player2.buffData.starMessenger;

                        // 行星飞船：连续向前方发射2道激光，间隔0.15s
                        const laserCount = gameState.player2.buffData.laserCount || 2;
                        const laserDelay = 150; // 0.15秒

                        for (let i = 0; i < laserCount; i++) {
                            setTimeout(() => {
                                if (gameState.gameActive) {
                                    // 创建激光投射物
                                    const projectile = {
                                        x: gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5),
                                        y: gameState.player2.y,
                                        speedX: gameState.player2.direction * baseSpeed,
                                        speedY: 0,
                                        owner: 'player2',
                                        color: gameState.player2.color,
                                        damage: damage,
                                        isLaser: true,
                                        isStarMessenger: isStarMessenger,
                                        isCrit: isCrit // 标记是否暴击
                                    };

                                    gameState.projectiles.push(projectile);
                                }
                            }, i * laserDelay);
                        }

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                    // 检查是否是多子弹BUFF（裂空神射手或六芒星裁者）
                    else if (gameState.player2.buffData.multiShot && gameState.player2.buffData.multiShotCount > 1) {
                        const projectileX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player2.y;
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player2.buffData.starMessenger;

                        // 检查是否是六芒星裁者(需要延时发射)
                        const isStarbreaker = gameState.player2.buffData.starbreaker;

                        if (isStarbreaker) {
                            // 六芒星裁者：按指定时间间隔发射6个方向的子弹
                            // 0°(0s), 60°(0.06s), 120°(0.12s), 180°(0.18s), 240°(0.24s), 300°(0.3s)
                            const angles = [0, 60, 120, 180, 240, 300];
                            const delays = [0, 60, 120, 180, 240, 300];

                            angles.forEach((angleDeg, index) => {
                                setTimeout(() => {
                                    if (gameState.gameActive) {
                                        const angle = angleDeg * Math.PI / 180;
                                        const speedX = baseSpeed * Math.cos(angle);
                                        const speedY = baseSpeed * Math.sin(angle);

                                        gameState.projectiles.push({
                                            x: gameState.player2.x,
                                            y: gameState.player2.y,
                                            speedX: speedX,
                                            speedY: speedY,
                                            owner: 'player2',
                                            color: gameState.player2.color,
                                            damage: damage,
                                            isStarMessenger: isStarMessenger,
                                            isCrit: isCrit // 标记是否暴击
                                        });
                                    }
                                }, delays[index]);
                            });

                            gameState.player2.energy -= attackEnergyCost;
                            gameState.player2.lastAttackTime = currentTime;

                            // 检查是否有攻击后加速效果
                            if (gameState.player2.buffData.attackBoost) {
                                gameState.player2.buffData.attackBoost.active = true;
                                gameState.player2.buffData.attackBoost.startTime = currentTime;
                            }
                        } else {
                            // 裂空神射手等：立即发射多颗扇形子弹
                            for (let i = 0; i < gameState.player2.buffData.multiShotCount; i++) {
                                const angle = (gameState.player2.buffData.multiShotAngles[i] || 0) * Math.PI / 180;
                                const speedX = gameState.player2.direction * baseSpeed * Math.cos(angle);
                                const speedY = baseSpeed * Math.sin(angle);

                                const isGhostKnight = gameState.player2.buffData.ghostknight;
                                const isHealingArrow = gameState.player2.buffData.healingArrow;
                                const isSuperCrossbow = gameState.player2.buffData.superCrossbow;
                                const projectile = {
                                    x: projectileX,
                                    y: projectileY,
                                    speedX: speedX,
                                    speedY: speedY,
                                    owner: 'player2',
                                    color: isGhostKnight ? '#FFD700' : gameState.player2.color, // 魅影骑士长矛用金色
                                    damage: damage,
                                    direction: gameState.player2.direction,
                                    isStarMessenger: isStarMessenger,
                                    isCrit: isCrit // 标记是否暴击
                                };

                                // 添加箭头颜色
                                if (isHealingArrow) {
                                    projectile.arrowHeadColor = '#00FF00'; // 绿色箭头
                                } else if (isSuperCrossbow) {
                                    projectile.arrowHeadColor = '#FFD700'; // 金色箭头
                                }

                                // 如果是魅影骑士，添加长矛属性
                                if (isGhostKnight) {
                                    const spearType = gameState.player2.spearType || 'fire';
                                    projectile.isSpear = true;
                                    projectile.spearType = spearType;
                                    // 如果是飞燕巨龙觉醒buff，添加飞龙球属性
                                    if (gameState.player2.buffData.flyingDragon) {
                                        projectile.isFlyingDragonBall = true;
                                        projectile.size = PROJECTILE_SIZE * 2; // 碰撞范围增大一倍
                                    }
                                }

                                gameState.projectiles.push(projectile);
                            }

                            gameState.player2.energy -= attackEnergyCost;
                            gameState.player2.lastAttackTime = currentTime;

                            // 检查是否有攻击后加速效果
                            if (gameState.player2.buffData.attackBoost) {
                                gameState.player2.buffData.attackBoost.active = true;
                                gameState.player2.buffData.attackBoost.startTime = currentTime;
                            }
                        }
                    } else {
                        // 单发子弹
                        const projectileX = gameState.player2.x + (gameState.player2.direction * PLAYER_SIZE * 1.5);
                        const projectileY = gameState.player2.y;
                        const baseSpeed = (gameState.player2.buffData.projectileSpeedMultiplier || 1) * 10;
                        const isStarMessenger = gameState.player2.buffData.starMessenger;

                        gameState.projectiles.push({
                            x: projectileX,
                            y: projectileY,
                            speedX: gameState.player2.direction * baseSpeed,
                            speedY: 0,
                            owner: 'player2',
                            color: gameState.player2.color,
                            damage: damage,
                            isStarMessenger: isStarMessenger,
                            isCrit: isCrit // 标记是否暴击
                        });

                        gameState.player2.energy -= attackEnergyCost;
                        gameState.player2.lastAttackTime = currentTime;

                        // 检查是否有攻击后加速效果
                        if (gameState.player2.buffData.attackBoost) {
                            gameState.player2.buffData.attackBoost.active = true;
                            gameState.player2.buffData.attackBoost.startTime = currentTime;
                        }
                    }
                }
            }
            
            // 处理玩家二回复
            if (gameState.keysPressed.has('KeyM')) {
                const healCooldown = gameState.player2.buffData.healCooldown || INITIAL_VALUES.healCooldown;
                const healEnergyCost = gameState.player2.buffData.healEnergyCost || INITIAL_VALUES.healEnergyCost;
                const healAmount = gameState.player2.buffData.healAmount || INITIAL_VALUES.healAmount;
                
                if (gameState.player2.energy >= healEnergyCost &&
                    gameState.player2.health < gameState.player2.maxHealth &&
                    currentTime - gameState.player2.lastHealTime > healCooldown) {

                    const actualHealAmount = Math.min(healAmount, gameState.player2.maxHealth - gameState.player2.health);
                    gameState.player2.health = Math.min(gameState.player2.maxHealth,
                                                      gameState.player2.health + healAmount);
                    gameState.player2.totalHealed += actualHealAmount;
                    gameState.player2.energy -= healEnergyCost;
                    gameState.player2.lastHealTime = currentTime;

                    gameState.healEffects.push({
                        x: gameState.player2.x,
                        y: gameState.player2.y,
                        radius: PLAYER_SIZE * 2,
                        color: '#9b59b6',
                        startTime: currentTime,
                        duration: 1000
                    });

                    // 显示绿色回复数字在玩家二右侧
                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${healAmount}`, '#00FF00', 'right');

                    // 检查是否有回复后加速效果（不死战士）
                    if (gameState.player2.buffData.healBoost) {
                        gameState.player2.buffData.healBoost.active = true;
                        gameState.player2.buffData.healBoost.startTime = currentTime;
                    }
                }
            }
            
            // 更新投射物
            for (let i = gameState.projectiles.length - 1; i >= 0; i--) {
                const projectile = gameState.projectiles[i];

                // 金色盾牌的特殊运动逻辑
                if (projectile.isGoldShield) {
                    if (projectile.phase === 'out') {
                        // 飞出阶段：同时更新x和y位置
                        projectile.x += projectile.speedX;
                        projectile.y += projectile.speedY;

                        // 检查是否到达目标点(距离700像素)
                        const dx = projectile.x - projectile.startX;
                        const dy = projectile.y - projectile.startY;
                        const distFromStart = Math.sqrt(dx * dx + dy * dy);
                        if (distFromStart >= 700) {
                            projectile.phase = 'stay';
                            projectile.stayStartTime = currentTime;
                        }
                    } else if (projectile.phase === 'stay') {
                        // 停留阶段：停留0.2秒
                        if (currentTime - projectile.stayStartTime >= 200) {
                            projectile.phase = 'return';
                        }
                    } else if (projectile.phase === 'return') {
                        // 返回阶段：反方向移动
                        projectile.x -= projectile.speedX;
                        projectile.y -= projectile.speedY;

                        // 计算反弹后的总移动距离，用于判断是否回到起点附近
                        const dx = projectile.x - projectile.startX;
                        const dy = projectile.y - projectile.startY;
                        const distFromStart = Math.sqrt(dx * dx + dy * dy);
                        if (distFromStart < 10) {
                            // 已回到起点附近，移除盾牌
                            gameState.projectiles.splice(i, 1);
                            continue;
                        }
                    }
                }
                // 火箭弹的特殊运动逻辑
                else if (projectile.isRocket) {
                    // 移动火箭弹
                    projectile.x += projectile.speedX;
                    projectile.y += projectile.speedY;

                    // 计算已移动距离
                    projectile.traveledDistance = Math.abs(projectile.x - projectile.startX);

                    // 检查是否达到爆炸距离（600像素）
                    if (projectile.traveledDistance >= projectile.explosionDistance) {
                        // 添加爆炸效果
                        gameState.explosionEffects.push({
                            x: projectile.x,
                            y: projectile.y,
                            maxRadius: 100,
                            color: projectile.color,
                            startTime: Date.now(),
                            duration: 500
                        });

                        // 火箭弹爆炸，发射9个方向的小火箭弹
                        const explosionAngles = [0, 40, 80, 120, 160, 200, 240, 280, 320];
                        const baseSpeed = 7 * (projectile.owner === 'player1' ?
                            (gameState.player1.buffData.projectileSpeedMultiplier || 1) :
                            (gameState.player2.buffData.projectileSpeedMultiplier || 1)); // 小火箭弹速度0.7倍（基于玩家倍率）
                        const smallRocketDamage = projectile.smallRocketDamage || 40;

                        explosionAngles.forEach(angleDeg => {
                            const angle = angleDeg * Math.PI / 180;
                            const speedX = Math.cos(angle) * baseSpeed;
                            const speedY = Math.sin(angle) * baseSpeed;

                            gameState.projectiles.push({
                                x: projectile.x,
                                y: projectile.y,
                                speedX: speedX,
                                speedY: speedY,
                                owner: projectile.owner,
                                color: projectile.color,
                                damage: smallRocketDamage, // 小火箭弹伤害
                                isSmallRocket: true, // 标记为小火箭弹
                                isRocket: false // 不是大火箭弹
                            });
                        });

                        // 移除大火箭弹
                        gameState.projectiles.splice(i, 1);
                        continue;
                    }
                }
                // 回旋镖的特殊运动逻辑
                else if (projectile.isBoomerang) {
                    if (projectile.phase === 'out') {
                        // 飞出阶段：以弧形轨迹飞出
                        projectile.x += projectile.speedX;
                        projectile.y += projectile.speedY;

                        // 计算飞行距离
                        const distFromStart = Math.sqrt(
                            Math.pow(projectile.x - projectile.startX, 2) +
                            Math.pow(projectile.y - projectile.startY, 2)
                        );

                        // 弧形轨迹计算
                        if (projectile.arcTrajectory) {
                            // "越多越好"模式：使用不同弧度
                            const arcHeight = 150; // 弧形高度
                            const arcProgress = distFromStart / 700; // 0-1之间的进度（700像素距离）
                            const arcOffset = Math.sin(arcProgress * Math.PI) * arcHeight;
                            // 根据回旋镖索引添加不同的弧度偏移
                            projectile.y = projectile.startY + (projectile.arcAmplitude || 0) * Math.sin(arcProgress * Math.PI);
                        } else {
                            // 普通回旋镖轨迹
                            const arcHeight = 150;
                            const arcProgress = distFromStart / 650;
                            const arcOffset = Math.sin(arcProgress * Math.PI) * arcHeight;
                            projectile.y = projectile.startY - arcOffset;
                        }

                        // 检查是否到达目标点
                        const maxDistance = projectile.arcTrajectory ? 700 : 650;
                        if (distFromStart >= maxDistance) {
                            // 切换到飞回阶段
                            projectile.phase = 'in';
                        }
                    } else if (projectile.phase === 'in') {
                        // 飞回阶段：直线飞回玩家当前位置
                        let targetPlayerX, targetPlayerY;
                        if (projectile.ownerId === 1) {
                            targetPlayerX = gameState.player1.x;
                            targetPlayerY = gameState.player1.y;
                        } else {
                            targetPlayerX = gameState.player2.x;
                            targetPlayerY = gameState.player2.y;
                        }

                        const dx = targetPlayerX - projectile.x;
                        const dy = targetPlayerY - projectile.y;
                        const dist = Math.sqrt(dx * dx + dy * dy);

                        if (dist < 20) {
                            // 已返回玩家附近，移除回旋镖
                            gameState.projectiles.splice(i, 1);
                            continue;
                        }

                        // 以直线轨迹飞回玩家当前位置
                        const speed = 8;
                        projectile.x += (dx / dist) * speed;
                        projectile.y += (dy / dist) * speed;
                    }
                } else {
                    // 普通投射物
                    projectile.x += projectile.speedX;
                    projectile.y += projectile.speedY;
                }

                // 检测边界（非回旋镖才检测边界）
                if (!projectile.isBoomerang && !projectile.isRocket) {
                    if (projectile.x < -50 || projectile.x > canvas.width + 50 ||
                        projectile.y < -50 || projectile.y > canvas.height + 50) {
                        gameState.projectiles.splice(i, 1);
                        continue;
                    }
                }
                
                // 碰撞检测
                if (projectile.owner === 'player1' && gameState.player2.isAlive) {
                    const dx = projectile.x - gameState.player2.x;
                    const dy = projectile.y - gameState.player2.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const projSize = projectile.collisionSize || PROJECTILE_SIZE;

                    if (distance < PLAYER_SIZE + projSize) {
                        // 检查是否是回旋镖且已经击中过该目标
                        if (projectile.isBoomerang && projectile.hitTargets.has('player2')) {
                            // 回旋镖已经击中过该目标，不再造成伤害
                            continue;
                        }

                        // 检查明哲保身无敌状态
                        if (gameState.player2.buffData.wisdomActive) {
                            // 明哲保身生效中，不受到伤害
                            continue;
                        }

                        // 检查金盾战神防御形态的反弹
                        const isGoldShieldDefense = gameState.player2.buffData.goldshield &&
                                                  gameState.player2.form === 'defense' &&
                                                  gameState.keysPressed.has('KeyN') &&
                                                  !projectile.hasReflected;

                        // 检查护盾
                        if (isGoldShieldDefense || gameState.player2.shield) {
                            if (isGoldShieldDefense) {
                                // 金盾战神防御形态：反弹子弹
                                const reflectSpeedMultiplier = gameState.player2.buffData.reflectSpeedMultiplier || 0.7;
                                const reflectDamageMultiplier = gameState.player2.buffData.reflectDamageMultiplier || 0.6;
                                // 反弹反弹模式：自身受到的伤害乘数
                                const selfDamageMultiplier = gameState.player2.buffData.defenseSelfDamageMultiplier || 1;

                                const reflectedProjectile = {
                                    x: projectile.x,
                                    y: projectile.y,
                                    speedX: -projectile.speedX * reflectSpeedMultiplier,
                                    speedY: -projectile.speedY * reflectSpeedMultiplier,
                                    owner: 'player2',
                                    color: projectile.color,
                                    damage: projectile.damage * reflectDamageMultiplier,
                                    isBoomerang: false,
                                    isSpear: projectile.isSpear || false,
                                    spearType: projectile.spearType || 'fire',
                                    direction: -1,
                                    hasReflected: true
                                };

                                gameState.projectiles.push(reflectedProjectile);
                                // 自身受到原伤害的0.3倍
                                const selfDamage = projectile.damage * selfDamageMultiplier;
                                gameState.player2.health = Math.max(0, gameState.player2.health - selfDamage);
                                showMessage(`金盾战神反弹！反弹伤害:${(projectile.damage * reflectDamageMultiplier).toFixed(2)}, 自身伤害:${selfDamage.toFixed(2)}`, '#FFD700');
                            } else if (gameState.player2.shield) {
                                // 先计算基础伤害（包括防御力和免伤率），再从护盾值中扣除
                                let shieldBaseDamage = projectile.damage;
                                let shieldDamageReduction = 0;
                                let shieldDefense = gameState.player2.buffData.defense || 0;
                                if (gameState.player2.buffData.safetyMechanismActive) {
                                    shieldDamageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player2.buffData.damageReduction) {
                                    shieldDamageReduction += gameState.player2.buffData.damageReduction;
                                }
                                shieldDamageReduction += (gameState.player2.randomBuffDamageReduction || 0);
                                if (gameState.player2.buffData.selfDestructActive) {
                                    shieldDamageReduction += (gameState.player2.buffData.selfDestructDamageReduction || 0.4);
                                }
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                shieldBaseDamage = Math.max(0, (shieldBaseDamage - shieldDefense) * Math.max(0, 1 - shieldDamageReduction));
                                if (projectile.isCrit) {
                                    shieldBaseDamage *= (projectile.critMultiplier || 2);
                                }
                                // 然后公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）- 护盾值
                                const shieldResultP2 = applyShieldAbsorption(gameState.player2, Math.round(shieldBaseDamage));
                                // 显示护盾吸收的白色浮动数字
                                if (shieldResultP2.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾吸收${Math.round(shieldResultP2.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                if (shieldResultP2.healthDamage > 0) {
                                    gameState.player2.health = Math.max(0, gameState.player2.health - shieldResultP2.healthDamage);
                                    gameState.player1.totalDamageDealt += shieldResultP2.healthDamage;
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(shieldResultP2.healthDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                            }

                            if (projectile.isBoomerang) {
                                projectile.hitTargets.add('player2');
                            } else {
                                gameState.projectiles.splice(i, 1);
                            }
                        } else {
                            // 检查是否是冰矛
                            if (projectile.isSpear && projectile.spearType === 'ice') {
                                // 检查是否是冰封战神模式
                                const isIceGod = gameState.player1.buffData.iceGod || false;

                                let healthDamage, energyDamage;

                                if (isIceGod) {
                                    // 冰封战神模式：扣60生命值和80能量值
                                    healthDamage = gameState.player1.buffData.iceGodHealthDamage || 60;
                                    energyDamage = gameState.player1.buffData.iceGodEnergyDamage || 80;

                                    // 添加减速效果
                                    const slowDuration = gameState.player1.buffData.iceGodSlowDuration || 2000;
                                    const slowMultiplier = gameState.player1.buffData.iceGodSlowMultiplier || 0.3;
                                    gameState.player2.slowEffects.push({
                                        startTime: currentTime,
                                        duration: slowDuration,
                                        multiplier: slowMultiplier
                                    });
                                } else {
                                    // 普通冰矛：使用固定值
                                    healthDamage = gameState.player1.buffData.iceSpearHealthDamage || 50;
                                    energyDamage = gameState.player1.buffData.iceSpearEnergyDamage || 30;

                                    // 添加减速效果
                                    const slowDuration = gameState.player1.buffData.iceSpearSlowDuration || 1500;
                                    const slowMultiplier = gameState.player1.buffData.iceSpearSlowMultiplier || 0.3;
                                    gameState.player2.slowEffects.push({
                                        startTime: currentTime,
                                        duration: slowDuration,
                                        multiplier: slowMultiplier
                                    });
                                }

                                // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤20%、免伤神力25%、炸弹附体免伤40%
                                let actualHealthDamage = healthDamage;
                                let damageReduction = 0;
                                // 获取玩家2的防御力（金盾战神防御形态使用defenseDefense属性）
                                let defense = gameState.player2.buffData.defense || 0;

                                if (gameState.player2.buffData.safetyMechanismActive) {
                                    damageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player2.buffData.damageReduction) {
                                    damageReduction += gameState.player2.buffData.damageReduction;
                                }
                                // 免伤神力
                                damageReduction += (gameState.player2.randomBuffDamageReduction || 0);
                                // 炸弹附体（自爆）状态免伤40%
                                if (gameState.player2.buffData.selfDestructActive) {
                                    damageReduction += (gameState.player2.buffData.selfDestructDamageReduction || 0.4);
                                }
                                // 金盾战神防御形态：使用防御形态的防御力
                                if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                                    defense = gameState.player2.buffData.defenseDefense || 10;
                                }
                                // 伤害减免上限为100%
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                actualHealthDamage = Math.max(0, (healthDamage - defense) * Math.max(0, 1 - damageReduction));
                                if (projectile.isCrit) {
                                    actualHealthDamage *= (projectile.critMultiplier || 2);
                                }

                                // 护盾吸收：先扣除护盾再扣除生命值
                                const shieldResult = applyShieldAbsorption(gameState.player2, actualHealthDamage);
                                actualHealthDamage = shieldResult.healthDamage;

                                gameState.player2.health = Math.max(0, gameState.player2.health - actualHealthDamage);
                                gameState.player2.energy = Math.max(0, gameState.player2.energy - energyDamage);
                                gameState.player1.totalDamageDealt += actualHealthDamage;

                                // 显示护盾吸收的白色浮动数字
                                if (shieldResult.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾${Math.round(shieldResult.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                // 显示红色生命值伤害在玩家二左侧，蓝色能量伤害在玩家二头顶
                                if (actualHealthDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(actualHealthDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                                showFloatingNumber(gameState.player2.x, gameState.player2.y - PLAYER_SIZE * 2, `-${energyDamage}`, '#87CEEB', 'center', projectile.isCrit);

                                // 回复之箭：命中后回复自身生命值和能量
                                if (gameState.player1.buffData.healingArrow && gameState.player1.isAlive) {
                                    const healHealth = gameState.player1.buffData.healOnHitHealth || 30;
                                    const healEnergy = gameState.player1.buffData.healOnHitEnergy || 20;
                                    gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + healHealth);
                                    gameState.player1.energy = Math.min(gameState.player1.maxEnergy, gameState.player1.energy + healEnergy);
                                    gameState.player1.totalHealed += healHealth;
                                    
                                    // 显示绿色回复数字在玩家一右侧
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${healHealth}`, '#00FF00', 'right');
                                }

                                gameState.projectiles.splice(i, 1);
                            } else if (projectile.isSpear && projectile.spearType === 'fire') {
                                // 火之使者火矛：伤害增加20%，并触发灼烧效果
                                const isFireEnvoy = gameState.player1.buffData.fireEnvoy || false;
                                let damage = projectile.damage;
                                
                                // 火之使者觉醒：伤害增加20%
                                if (isFireEnvoy) {
                                    damage *= (gameState.player1.buffData.fireEnvoyDamageMultiplier || 1.2);
                                }
                                
                                // 检查伤害减免
                                let actualDamage = damage;
                                let damageReduction = 0;
                                // 获取玩家2的防御力（金盾战神防御形态使用defenseDefense属性）
                                let defense = gameState.player2.buffData.defense || 0;

                                if (gameState.player2.buffData.safetyMechanismActive) {
                                    damageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player2.buffData.damageReduction) {
                                    damageReduction += gameState.player2.buffData.damageReduction;
                                }
                                // 免伤神力
                                damageReduction += (gameState.player2.randomBuffDamageReduction || 0);
                                // 金盾战神防御形态：使用防御形态的防御力
                                if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                                    defense = gameState.player2.buffData.defenseDefense || 10;
                                }
                                // 伤害减免上限为100%
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
                                if (projectile.isCrit) {
                                    actualDamage *= (projectile.critMultiplier || 2);
                                }

                                // 护盾吸收：先扣除护盾再扣除生命值
                                const shieldResult1 = applyShieldAbsorption(gameState.player2, actualDamage);
                                actualDamage = shieldResult1.healthDamage;

                                gameState.player2.health = Math.max(0, gameState.player2.health - actualDamage);
                                gameState.player1.totalDamageDealt += actualDamage;

                                // 显示护盾吸收的白色浮动数字
                                if (shieldResult1.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾吸收${Math.round(shieldResult1.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                if (actualDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                                
                                // 火之使者觉醒：触发灼烧效果（cd结束才触发）
                                if (isFireEnvoy && currentTime >= gameState.player1.fireBurnCooldownEnd) {
                                    // 开始灼烧效果
                                    gameState.player1.lastFireBurnTime = currentTime;
                                    // 灼烧结束后进入cd，cd 2s
                                    const burnEndTime = currentTime + 2500; // 灼烧持续2.5秒
                                    gameState.player1.fireBurnCooldownEnd = burnEndTime + 2000; // 灼烧结束后CD 2秒
                                    
                                    // 添加火焰效果到玩家二身上
                                    gameState.fireBurnEffects.push({
                                        targetPlayerId: 'player2',
                                        attackerColor: gameState.player1.color,
                                        startTime: currentTime,
                                        duration: 2500 // 火焰效果持续2.5秒
                                    });
                                    
                                    // 设置玩家二的灼烧状态
                                    gameState.player2.burning = true;
                                    gameState.player2.burnStartTime = currentTime; // 立即开始
                                    gameState.player2.burnEndTime = burnEndTime; // 持续2.5秒
                                    gameState.player2.burnDamage = gameState.player1.buffData.burnDamage || 20;
                                    gameState.player2.burnLastTickTime = currentTime; // 第一次伤害立即
                                }
                                
                                // 显示红色伤害数字在玩家二左侧
                                gameState.projectiles.splice(i, 1);
                            } else {
                                // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤20%
                                let actualDamage = projectile.damage;
                                let damageReduction = 0;
                                // 获取玩家2的防御力（金盾战神防御形态使用defenseDefense属性）
                                let defense = gameState.player2.buffData.defense || 0;
                                
                                if (gameState.player2.buffData.safetyMechanismActive) {
                                    damageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player2.buffData.damageReduction) {
                                    damageReduction += gameState.player2.buffData.damageReduction;
                                }
                                // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                                if (gameState.player2.buffData.ironfist) {
                                    const hitThreshold = gameState.player2.buffData.ironFistHitThreshold || 4;
                                    const hitsTaken = gameState.player2.buffData.ironFistHitsTaken || 0;
                                    if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                        damageReduction += (gameState.player2.buffData.punchDamageReduction || 0.5);
                                    }
                                    gameState.player2.buffData.ironFistHitsTaken = hitsTaken + 1;
                                }
                                // 免伤神力
                                damageReduction += (gameState.player2.randomBuffDamageReduction || 0);
                                // 炸弹附体（自爆）状态免伤40%
                                if (gameState.player2.buffData.selfDestructActive) {
                                    damageReduction += (gameState.player2.buffData.selfDestructDamageReduction || 0.4);
                                }
                                // 金盾战神防御形态：使用防御形态的防御力
                                if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                                    defense = gameState.player2.buffData.defenseDefense || 10;
                                }
                                // 伤害减免上限为100%
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                actualDamage = Math.max(0, (projectile.damage - defense) * Math.max(0, 1 - damageReduction));
                                if (projectile.isCrit) {
                                    actualDamage *= (projectile.critMultiplier || 2);
                                }

                                // 护盾吸收：先扣除护盾再扣除生命值
                                const shieldResult2 = applyShieldAbsorption(gameState.player2, actualDamage);
                                actualDamage = shieldResult2.healthDamage;

                                gameState.player2.health = Math.max(0, gameState.player2.health - actualDamage);
                                gameState.player1.totalDamageDealt += actualDamage;
                                // 显示护盾吸收的白色浮动数字
                                if (shieldResult2.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾吸收${Math.round(shieldResult2.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                // 显示红色伤害数字在玩家二左侧
                                if (actualDamage > 0) {
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }

                                // 回复之箭：命中后回复自身生命值和能量
                                if (gameState.player1.buffData.healingArrow && gameState.player1.isAlive) {
                                    const healHealth = gameState.player1.buffData.healOnHitHealth || 50;
                                    const healEnergy = gameState.player1.buffData.healOnHitEnergy || 20;
                                    gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + healHealth);
                                    gameState.player1.energy = Math.min(gameState.player1.maxEnergy, gameState.player1.energy + healEnergy);
                                    gameState.player1.totalHealed += healHealth;
                                    // 显示绿色回复数字在玩家一右侧
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${healHealth}`, '#00FF00', 'right');
                                }

                                // 超强回旋镖：命中后回复自身生命值（仅在无护盾造成伤害时触发）
                                if (projectile.isBoomerang && projectile.owner === 'player1' && actualDamage > 0) {
                                    const p1HealOnHit = gameState.player1.buffData.healOnHit;
                                    if (p1HealOnHit && p1HealOnHit > 0 && gameState.player1.isAlive) {
                                        const healHealth = p1HealOnHit;
                                        gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + healHealth);
                                        gameState.player1.totalHealed += healHealth;
                                        // 显示绿色回复数字在玩家一右侧
                                        showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${healHealth}`, '#00FF00', 'right');
                                    }
                                }

                                // 火星大力拳：命中时击退150像素，若击退到边界则眩晕2秒
                                if (projectile.isMarsFist) {
                                    const knockbackDistance = 150;
                                    const knockbackSpeed = 15;
                                    const directionX = projectile.speedX > 0 ? 1 : -1;
                                    
                                    // 计算目标位置
                                    let newX = gameState.player2.x + directionX * knockbackDistance;
                                    
                                    // 检查是否超过边界
                                    const boundary = PLAYER_SIZE;
                                    let hitBoundary = false;
                                    if (newX < boundary) {
                                        newX = boundary;
                                        hitBoundary = true;
                                    } else if (newX > canvas.width - boundary) {
                                        newX = canvas.width - boundary;
                                        hitBoundary = true;
                                    }
                                    
                                    // 添加击退效果
                                    gameState.player2.knockbackEffect = {
                                        startX: gameState.player2.x,
                                        endX: newX,
                                        startTime: currentTime,
                                        duration: knockbackDistance / knockbackSpeed * 16.67,
                                        speed: knockbackSpeed * directionX
                                    };
                                    
                                    // 如果击退到边界，眩晕2秒
                                    if (hitBoundary) {
                                        gameState.player2.stunned = true;
                                        gameState.player2.stunEndTime = currentTime + 2000;
                                        showMessage('玩家二被眩晕2秒！', '#ff4500');
                                    }
                                }

                                // 如果是大火箭弹，添加爆炸效果
                                if (projectile.isRocket) {
                                    gameState.explosionEffects.push({
                                        x: projectile.x,
                                        y: projectile.y,
                                        maxRadius: 100,
                                        color: projectile.color,
                                        startTime: Date.now(),
                                        duration: 500
                                    });
                                }

                                if (projectile.isBoomerang) {
                                    projectile.hitTargets.add('player2');
                                } else {
                                    gameState.projectiles.splice(i, 1);
                                }
                            }

                            // 检查玩家二保底机制触发
                            checkSafetyMechanism(gameState.player2, gameState.player1);
                        }
                    }
                } else if (projectile.owner === 'player2' && gameState.player1.isAlive) {
                    const dx = projectile.x - gameState.player1.x;
                    const dy = projectile.y - gameState.player1.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const projSize = projectile.collisionSize || PROJECTILE_SIZE;

                    if (distance < PLAYER_SIZE + projSize) {
                        // 检查是否是回旋镖且已经击中过该目标
                        if (projectile.isBoomerang && projectile.hitTargets.has('player1')) {
                            // 回旋镖已经击中过该目标，不再造成伤害
                            continue;
                        }

                        // 检查明哲保身无敌状态
                        if (gameState.player1.buffData.wisdomActive) {
                            // 明哲保身生效中，不受到伤害
                            continue;
                        }

                        // 检查金盾战神防御形态的反弹
                        const isGoldShieldDefense = gameState.player1.buffData.goldshield &&
                                                  gameState.player1.form === 'defense' &&
                                                  gameState.keysPressed.has('KeyF') &&
                                                  !projectile.hasReflected;

                        // 检查护盾
                        if (isGoldShieldDefense || gameState.player1.shield) {
                            if (isGoldShieldDefense) {
                                // 金盾战神防御形态：反弹子弹
                                const reflectSpeedMultiplier = gameState.player1.buffData.reflectSpeedMultiplier || 0.7;
                                const reflectDamageMultiplier = gameState.player1.buffData.reflectDamageMultiplier || 0.6;
                                // 反弹反弹模式：自身受到的伤害乘数
                                const selfDamageMultiplier = gameState.player1.buffData.defenseSelfDamageMultiplier || 1;

                                const reflectedProjectile = {
                                    x: projectile.x,
                                    y: projectile.y,
                                    speedX: -projectile.speedX * reflectSpeedMultiplier,
                                    speedY: -projectile.speedY * reflectSpeedMultiplier,
                                    owner: 'player1',
                                    color: projectile.color,
                                    damage: projectile.damage * reflectDamageMultiplier,
                                    isBoomerang: false,
                                    isSpear: projectile.isSpear || false,
                                    spearType: projectile.spearType || 'fire',
                                    direction: -1,
                                    hasReflected: true
                                };

                                gameState.projectiles.push(reflectedProjectile);
                                // 自身受到原伤害的0.3倍
                                const selfDamage = projectile.damage * selfDamageMultiplier;
                                gameState.player1.health = Math.max(0, gameState.player1.health - selfDamage);
                                showMessage(`金盾战神反弹！反弹伤害:${(projectile.damage * reflectDamageMultiplier).toFixed(2)}, 自身伤害:${selfDamage.toFixed(2)}`, '#FFD700');
                            } else if (gameState.player1.shield) {
                                // 先计算基础伤害（包括防御力和免伤率），再从护盾值中扣除
                                let shieldBaseDamage = projectile.damage;
                                let shieldDamageReduction = 0;
                                let shieldDefense = gameState.player1.buffData.defense || 0;
                                if (gameState.player1.buffData.safetyMechanismActive) {
                                    shieldDamageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player1.buffData.damageReduction) {
                                    shieldDamageReduction += gameState.player1.buffData.damageReduction;
                                }
                                shieldDamageReduction += (gameState.player1.randomBuffDamageReduction || 0);
                                if (gameState.player1.buffData.selfDestructActive) {
                                    shieldDamageReduction += (gameState.player1.buffData.selfDestructDamageReduction || 0.4);
                                }
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                shieldBaseDamage = Math.max(0, (shieldBaseDamage - shieldDefense) * Math.max(0, 1 - shieldDamageReduction));
                                if (projectile.isCrit) {
                                    shieldBaseDamage *= (projectile.critMultiplier || 2);
                                }
                                // 然后公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）- 护盾值
                                const shieldResultP1 = applyShieldAbsorption(gameState.player1, Math.round(shieldBaseDamage));
                                // 显示护盾吸收的白色浮动数字
                                if (shieldResultP1.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾吸收${Math.round(shieldResultP1.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                if (shieldResultP1.healthDamage > 0) {
                                    gameState.player1.health = Math.max(0, gameState.player1.health - shieldResultP1.healthDamage);
                                    gameState.player2.totalDamageDealt += shieldResultP1.healthDamage;
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(shieldResultP1.healthDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                            }

                            if (projectile.isBoomerang) {
                                projectile.hitTargets.add('player1');
                            } else {
                                gameState.projectiles.splice(i, 1);
                            }
                        } else {
                            // 检查是否是冰矛
                            if (projectile.isSpear && projectile.spearType === 'ice') {
                                // 检查是否是冰封战神模式
                                const isIceGod = gameState.player2.buffData.iceGod || false;

                                let healthDamage, energyDamage;

                                if (isIceGod) {
                                    // 冰封战神模式：扣60生命值和80能量值
                                    healthDamage = gameState.player2.buffData.iceGodHealthDamage || 60;
                                    energyDamage = gameState.player2.buffData.iceGodEnergyDamage || 80;

                                    // 添加减速效果
                                    const slowDuration = gameState.player2.buffData.iceGodSlowDuration || 2000;
                                    const slowMultiplier = gameState.player2.buffData.iceGodSlowMultiplier || 0.3;
                                    gameState.player1.slowEffects.push({
                                        startTime: currentTime,
                                        duration: slowDuration,
                                        multiplier: slowMultiplier
                                    });
                                } else {
                                    // 普通冰矛：使用固定值
                                    healthDamage = gameState.player2.buffData.iceSpearHealthDamage || 50;
                                    energyDamage = gameState.player2.buffData.iceSpearEnergyDamage || 30;

                                    // 添加减速效果
                                    const slowDuration = gameState.player2.buffData.iceSpearSlowDuration || 1500;
                                    const slowMultiplier = gameState.player2.buffData.iceSpearSlowMultiplier || 0.3;
                                    gameState.player1.slowEffects.push({
                                        startTime: currentTime,
                                        duration: slowDuration,
                                        multiplier: slowMultiplier
                                    });
                                }

                                // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤20%、金盾战神免伤、免伤神力25%、炸弹附体免伤40%
                                let actualHealthDamage = healthDamage;
                                let damageReduction = 0;
                                // 获取玩家1的防御力（金盾战神防御形态使用defenseDefense属性）
                                let defense = gameState.player1.buffData.defense || 0;

                                if (gameState.player1.buffData.safetyMechanismActive) {
                                    damageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                // 免伤神力
                                damageReduction += (gameState.player1.randomBuffDamageReduction || 0);
                                // 炸弹附体（自爆）状态免伤40%
                                if (gameState.player1.buffData.selfDestructActive) {
                                    damageReduction += (gameState.player1.buffData.selfDestructDamageReduction || 0.4);
                                }
                                // 金盾战神防御形态：防御状态和长按攻击有特殊伤害减免
                                if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                                    // 防御形态使用防御形态的防御力
                                    defense = gameState.player1.buffData.defenseDefense || 10;
                                    if (gameState.keysPressed.has('KeyF')) {
                                        // 长按攻击，只受到0.4倍伤害
                                        actualHealthDamage = Math.max(0, (healthDamage - defense) * (gameState.player1.buffData.defenseBlockingDamageMultiplier || 0.4) * Math.max(0, 1 - damageReduction));
                                    } else {
                                        // 防御状态，只受到0.8倍伤害
                                        actualHealthDamage = Math.max(0, (healthDamage - defense) * (gameState.player1.buffData.defenseDamageMultiplier || 0.8) * Math.max(0, 1 - damageReduction));
                                    }
                                }
                                if (gameState.player1.buffData.damageReduction) {
                                    damageReduction += gameState.player1.buffData.damageReduction;
                                }
                                // 伤害减免上限为100%（适用于非金盾战神情况）
                                if (!(gameState.player1.buffData.goldshield && gameState.player1.form === 'defense')) {
                                    // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                    // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                    actualHealthDamage = Math.max(0, (healthDamage - defense) * Math.max(0, 1 - damageReduction));
                                    if (projectile.isCrit) {
                                        actualHealthDamage *= (projectile.critMultiplier || 2);
                                    }
                                } else {
                                    // 金盾战神防御形态下也需要应用暴击
                                    if (projectile.isCrit) {
                                        actualHealthDamage *= (projectile.critMultiplier || 2);
                                    }
                                }

                                // 护盾吸收：先扣除护盾再扣除生命值
                                const shieldResultP1 = applyShieldAbsorption(gameState.player1, actualHealthDamage);
                                actualHealthDamage = shieldResultP1.healthDamage;

                                gameState.player1.health = Math.max(0, gameState.player1.health - actualHealthDamage);
                                gameState.player1.energy = Math.max(0, gameState.player1.energy - energyDamage);
                                gameState.player2.totalDamageDealt += actualHealthDamage;

                                // 显示护盾吸收的白色浮动数字
                                if (shieldResultP1.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾${Math.round(shieldResultP1.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                // 显示红色生命值伤害在玩家一左侧，蓝色能量伤害在玩家一头顶
                                if (actualHealthDamage > 0) {
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(actualHealthDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                                showFloatingNumber(gameState.player1.x, gameState.player1.y - PLAYER_SIZE * 2, `-${energyDamage}`, '#87CEEB', 'center', projectile.isCrit);

                                // 回复之箭：命中后回复自身生命值和能量
                                if (gameState.player2.buffData.healingArrow && gameState.player2.isAlive) {
                                    const healHealth = gameState.player2.buffData.healOnHitHealth || 30;
                                    const healEnergy = gameState.player2.buffData.healOnHitEnergy || 20;
                                    gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + healHealth);
                                    gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + healEnergy);
                                    gameState.player2.totalHealed += healHealth;
                                    // 显示绿色回复数字在玩家二右侧
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${healHealth}`, '#00FF00', 'right');
                                }
                                gameState.projectiles.splice(i, 1);
                            } else if (projectile.isSpear && projectile.spearType === 'fire') {
                                // 火之使者火矛：伤害增加20%，并触发灼烧效果
                                const isFireEnvoy = gameState.player2.buffData.fireEnvoy || false;
                                let damage = projectile.damage;
                                
                                // 火之使者觉醒：伤害增加20%
                                if (isFireEnvoy) {
                                    damage *= (gameState.player2.buffData.fireEnvoyDamageMultiplier || 1.2);
                                }
                                
                                // 检查伤害减免
                                let actualDamage = damage;
                                let damageReduction = 0;
                                // 获取玩家1的防御力（金盾战神防御形态使用defenseDefense属性）
                                let defense = gameState.player1.buffData.defense || 0;

                                if (gameState.player1.buffData.safetyMechanismActive) {
                                    damageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                                }
                                if (gameState.player1.buffData.damageReduction) {
                                    damageReduction += gameState.player1.buffData.damageReduction;
                                }
                                // 免伤神力
                                damageReduction += (gameState.player1.randomBuffDamageReduction || 0);
                                // 金盾战神防御形态免伤
                                if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                                    // 防御形态使用防御形态的防御力
                                    defense = gameState.player1.buffData.defenseDefense || 10;
                                    if (gameState.keysPressed.has('KeyF')) {
                                        actualDamage = Math.max(0, (damage - defense) * (gameState.player1.buffData.defenseBlockingDamageMultiplier || 0.4) * Math.max(0, 1 - damageReduction));
                                    } else {
                                        actualDamage = Math.max(0, (damage - defense) * (gameState.player1.buffData.defenseDamageMultiplier || 0.8) * Math.max(0, 1 - damageReduction));
                                    }
                                } else {
                                    // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                    // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                    actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
                                    if (projectile.isCrit) {
                                        actualDamage *= (projectile.critMultiplier || 2);
                                    }
                                }
                                // 金盾战神防御形态下也需要应用暴击
                                if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                                    if (projectile.isCrit) {
                                        actualDamage *= (projectile.critMultiplier || 2);
                                    }
                                }

                                // 护盾吸收：先扣除护盾再扣除生命值
                                const shieldResultP1Fire = applyShieldAbsorption(gameState.player1, actualDamage);
                                actualDamage = shieldResultP1Fire.healthDamage;

                                gameState.player1.health = Math.max(0, gameState.player1.health - actualDamage);
                                gameState.player2.totalDamageDealt += actualDamage;

                                // 显示护盾吸收的白色浮动数字
                                if (shieldResultP1Fire.shieldDamage > 0) {
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾吸收${Math.round(shieldResultP1Fire.shieldDamage)}`, '#FFFFFF', 'bottom');
                                }
                                if (actualDamage > 0) {
                                    showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', projectile.isCrit);
                                }
                                
                                // 火之使者觉醒：触发灼烧效果（cd结束才触发）
                                if (isFireEnvoy && currentTime >= gameState.player2.fireBurnCooldownEnd) {
                                    // 开始灼烧效果
                                    gameState.player2.lastFireBurnTime = currentTime;
                                    // 灼烧结束后进入cd，cd 2s
                                    const burnEndTime = currentTime + 2500; // 灼烧持续2.5秒
                                    gameState.player2.fireBurnCooldownEnd = burnEndTime + 2000; // 灼烧结束后CD 2秒
                                    
                                    // 添加火焰效果到玩家一身上
                                    gameState.fireBurnEffects.push({
                                        targetPlayerId: 'player1',
                                        attackerColor: gameState.player2.color,
                                        startTime: currentTime,
                                        duration: 2500 // 火焰效果持续2.5秒
                                    });
                                    
                                    // 设置玩家一的灼烧状态
                                    gameState.player1.burning = true;
                                    gameState.player1.burnStartTime = currentTime; // 立即开始
                                    gameState.player1.burnEndTime = burnEndTime; // 持续2.5秒
                                    gameState.player1.burnDamage = gameState.player2.buffData.burnDamage || 20;
                                    gameState.player1.burnLastTickTime = currentTime; // 第一次伤害立即
                                }
                                
                                // 显示红色伤害数字在玩家一左侧

                                // 回复之箭：命中后回复自身生命值和能量
                                if (gameState.player2.buffData.healingArrow && gameState.player2.isAlive) {
                                    const healHealth = gameState.player2.buffData.healOnHitHealth || 50;
                                    const healEnergy = gameState.player2.buffData.healOnHitEnergy || 20;
                                    gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + healHealth);
                                    gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + healEnergy);
                                    gameState.player2.totalHealed += healHealth;
                                    // 显示绿色回复数字在玩家二右侧
                                    showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${healHealth}`, '#00FF00', 'right');
                                }

                                gameState.projectiles.splice(i, 1);
                            } else {
                            // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤20%、金盾战神免伤
                            let actualDamage = projectile.damage;
                            let damageReduction = 0;
                            // 获取玩家1的防御力（金盾战神防御形态使用defenseDefense属性）
                            let defense = gameState.player1.buffData.defense || 0;

                            if (gameState.player1.buffData.safetyMechanismActive) {
                                damageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.5);
                            }
                            // 觉醒buff免伤
                            if (gameState.player1.buffData.damageReduction) {
                                damageReduction += gameState.player1.buffData.damageReduction;
                            }
                            // 随机buff免伤
                            damageReduction += (gameState.player1.randomBuffDamageReduction || 0);
                            // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                            if (gameState.player1.buffData.ironfist) {
                                const hitThreshold = gameState.player1.buffData.ironFistHitThreshold || 4;
                                const hitsTaken = gameState.player1.buffData.ironFistHitsTaken || 0;
                                if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                    damageReduction += (gameState.player1.buffData.punchDamageReduction || 0.5);
                                }
                                gameState.player1.buffData.ironFistHitsTaken = hitsTaken + 1;
                            }
                            // 金盾战神防御形态免伤：防御状态0.8倍，长按攻击0.4倍
                            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense') {
                                // 防御形态使用防御形态的防御力
                                defense = gameState.player1.buffData.defenseDefense || 10;
                                if (gameState.keysPressed.has('KeyF')) {
                                    // 长按攻击，只受到0.4倍伤害
                                    actualDamage = Math.max(0, (projectile.damage - defense) * (gameState.player1.buffData.defenseBlockingDamageMultiplier || 0.4));
                                } else {
                                    // 防御状态，只受到0.8倍伤害
                                    actualDamage = Math.max(0, (projectile.damage - defense) * (gameState.player1.buffData.defenseDamageMultiplier || 0.8));
                                }
                            }
                            // 伤害减免上限为100%（适用于非金盾战神情况）
                            if (!(gameState.player1.buffData.goldshield && gameState.player1.form === 'defense')) {
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                                actualDamage = Math.max(0, (projectile.damage - defense) * Math.max(0, 1 - damageReduction));
                                if (projectile.isCrit) {
                                    actualDamage *= (projectile.critMultiplier || 2);
                                }
                            } else {
                                // 金盾战神防御形态下也需要应用暴击
                                if (projectile.isCrit) {
                                    actualDamage *= (projectile.critMultiplier || 2);
                                }
                            }

                            // 护盾吸收：先扣除护盾再扣除生命值
                            const shieldResultP1Bullet = applyShieldAbsorption(gameState.player1, actualDamage);
                            actualDamage = shieldResultP1Bullet.healthDamage;

                            gameState.player1.health = Math.max(0, gameState.player1.health - actualDamage);
                            gameState.player2.totalDamageDealt += actualDamage;
                            // 显示护盾吸收的白色浮动数字
                            if (shieldResultP1Bullet.shieldDamage > 0) {
                                showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾吸收${Math.round(shieldResultP1Bullet.shieldDamage)}`, '#FFFFFF', 'bottom');
                            }
                            // 显示红色伤害数字在玩家一左侧
                            if (actualDamage > 0) {
                                showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', projectile.isCrit);
                            }

                            // 回复之箭：命中后回复自身生命值和能量
                            if (gameState.player2.buffData.healingArrow && gameState.player2.isAlive) {
                                const healHealth = gameState.player2.buffData.healOnHitHealth || 50;
                                const healEnergy = gameState.player2.buffData.healOnHitEnergy || 20;
                                gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + healHealth);
                                gameState.player2.energy = Math.min(gameState.player2.maxEnergy, gameState.player2.energy + healEnergy);
                                gameState.player2.totalHealed += healHealth;
                                // 显示绿色回复数字在玩家二右侧
                                showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${healHealth}`, '#00FF00', 'right');
                            }

                                // 超强回旋镖：命中后回复自身生命值（仅在无护盾造成伤害时触发）
                                if (projectile.isBoomerang && projectile.owner === 'player2' && actualDamage > 0) {
                                    const p2HealOnHit = gameState.player2.buffData.healOnHit;
                                    if (p2HealOnHit && p2HealOnHit > 0 && gameState.player2.isAlive) {
                                        const healHealth = p2HealOnHit;
                                        gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + healHealth);
                                        gameState.player2.totalHealed += healHealth;
                                        // 显示绿色回复数字在玩家二右侧
                                        showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${healHealth}`, '#00FF00', 'right');
                                    }
                                }

                            // 火星大力拳：命中时击退150像素，若击退到边界则眩晕2秒
                            if (projectile.isMarsFist) {
                                const knockbackDistance = 150;
                                const knockbackSpeed = 15;
                                const directionX = projectile.speedX > 0 ? 1 : -1;
                                
                                // 计算目标位置
                                let newX = gameState.player1.x + directionX * knockbackDistance;
                                
                                // 检查是否超过边界
                                const boundary = PLAYER_SIZE;
                                let hitBoundary = false;
                                if (newX < boundary) {
                                    newX = boundary;
                                    hitBoundary = true;
                                } else if (newX > canvas.width - boundary) {
                                    newX = canvas.width - boundary;
                                    hitBoundary = true;
                                }
                                
                                // 添加击退效果
                                gameState.player1.knockbackEffect = {
                                    startX: gameState.player1.x,
                                    endX: newX,
                                    startTime: currentTime,
                                    duration: knockbackDistance / knockbackSpeed * 16.67,
                                    speed: knockbackSpeed * directionX
                                };
                                
                                // 如果击退到边界，眩晕2秒
                                if (hitBoundary) {
                                    gameState.player1.stunned = true;
                                    gameState.player1.stunEndTime = currentTime + 2000;
                                    showMessage('玩家一被眩晕2秒！', '#ff4500');
                                }
                            }

                            // 如果是大火箭弹，添加爆炸效果
                            if (projectile.isRocket) {
                                gameState.explosionEffects.push({
                                    x: projectile.x,
                                    y: projectile.y,
                                    maxRadius: 100,
                                    color: projectile.color,
                                    startTime: Date.now(),
                                    duration: 500
                                });
                            }

                            if (projectile.isBoomerang) {
                                projectile.hitTargets.add('player1');
                            } else {
                                gameState.projectiles.splice(i, 1);
                            }
                        }

                        // 检查玩家一保底机制触发
                        checkSafetyMechanism(gameState.player1, gameState.player2);
                    }
                }
                }
            }

            // 更新投掷炸弹
            for (let i = gameState.thrownBombs.length - 1; i >= 0; i--) {
                const bomb = gameState.thrownBombs[i];
                const attacker = bomb.owner === 'player1' ? gameState.player1 : gameState.player2;
                const enemy = bomb.owner === 'player1' ? gameState.player2 : gameState.player1;
                
                // 更新抛物线运动
                bomb.time += 1;
                bomb.x += bomb.speedX;
                
                // 计算抛物线高度
                const progress = bomb.time / bomb.maxTime;
                const arcHeight = -100 * Math.sin(progress * Math.PI);
                bomb.y = bomb.startY + arcHeight;
                
                // 检测是否碰撞敌方
                let hitEnemy = false;
                if (enemy.isAlive) {
                    const dx = bomb.x - enemy.x;
                    const dy = bomb.y - enemy.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < PLAYER_SIZE + 15) {
                        hitEnemy = true;
                        // 对敌方造成碰撞伤害，应用随机buff伤害加成
                        let damage = bomb.collisionDamage * (attacker.randomBuffDamageMultiplier || 1);
                        // 检查伤害减免
                        let actualDamage = damage;
                        let damageReduction = 0;
                        const defense = enemy.buffData.defense || 0;
                        if (enemy.buffData.safetyMechanismActive) {
                            damageReduction += 0.6;
                        }
                        if (enemy.buffData.damageReduction) {
                            damageReduction += enemy.buffData.damageReduction;
                        }
                        // 随机buff免伤
                        damageReduction += (enemy.randomBuffDamageReduction || 0);
                        // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                        if (enemy.buffData.ironfist) {
                            const hitThreshold = enemy.buffData.ironFistHitThreshold || 4;
                            const hitsTaken = enemy.buffData.ironFistHitsTaken || 0;
                            if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                damageReduction += (enemy.buffData.punchDamageReduction || 0.5);
                            }
                            enemy.buffData.ironFistHitsTaken = hitsTaken + 1;
                        }
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultBomb = applyShieldAbsorption(enemy, actualDamage);
                        actualDamage = shieldResultBomb.healthDamage;

                        enemy.health = Math.max(0, enemy.health - actualDamage);
                        attacker.totalDamageDealt += actualDamage;
                        // 显示护盾吸收的白色浮动数字
                        if (shieldResultBomb.shieldDamage > 0) {
                            showFloatingNumber(enemy.x, enemy.y, `护盾吸收${Math.round(shieldResultBomb.shieldDamage)}`, '#FFFFFF', 'bottom');
                        }
                        if (actualDamage > 0) {
                            showFloatingNumber(enemy.x, enemy.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left');
                        }

                        // 连环炸弹觉醒：炸到敌方回复生命值
                        if (bomb.chainBombHeal && bomb.chainBombHeal > 0) {
                            attacker.health = Math.min(attacker.maxHealth, attacker.health + bomb.chainBombHeal);
                            showFloatingNumber(attacker.x, attacker.y, `+${bomb.chainBombHeal}`, '#00ff00', 'right');
                        }

                        // 检查敌方保底机制触发（不死战士）
                        checkSafetyMechanism(enemy, attacker);
                    }
                }
                
                // 检测是否到达飞行时间到或者碰撞到敌人
                if (bomb.time >= bomb.maxTime || hitEnemy) {
                    // 爆炸
                    gameState.explosionEffects.push({
                        x: bomb.x,
                        y: bomb.y,
                        maxRadius: bomb.explosionRadius,
                        color: bomb.color,
                        startTime: currentTime,
                        duration: 500
                    });
                    
                    // 爆炸范围内伤害
                    if (enemy.isAlive) {
                        const dx = enemy.x - bomb.x;
                        const dy = enemy.y - bomb.y;
                        const distance = Math.sqrt(dx * dx + dy * dy);
                        if (distance <= bomb.explosionRadius) {
                            // 检查金盾战神防御形态反弹
                            const isGoldShieldDefense = enemy.buffData.goldshield &&
                                                       enemy.form === 'defense' &&
                                                       gameState.keysPressed.has(enemy === gameState.player1 ? 'KeyF' : 'KeyN');
                            
                            if (isGoldShieldDefense) {
                                // 金盾战神防御形态反弹子弹
                                // 子弹基础速度300，反弹速度210（即0.7倍）
                                const reflectSpeed = 210;
                                const reflectDamage = bomb.explosionDamage * 2;
                                const dx = attacker.x - bomb.x;
                                const dy = attacker.y - bomb.y;
                                const dist = Math.sqrt(dx * dx + dy * dy) || 1;

                                const reflectedProjectile = {
                                    x: bomb.x,
                                    y: bomb.y,
                                    speedX: (dx / dist) * reflectSpeed,
                                    speedY: (dy / dist) * reflectSpeed,
                                    owner: enemy.id,
                                    color: '#FFD700',
                                    damage: reflectDamage,
                                    isBoomerang: false,
                                    isSpear: false,
                                    direction: dx > 0 ? 1 : -1,
                                    hasReflected: true
                                };
                                gameState.projectiles.push(reflectedProjectile);

                                showMessage(`金盾战神反弹炸弹！反弹伤害:${Math.round(reflectDamage)}`, '#FFD700');
                            } else if (enemy.shield) {
                                // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                                let damageReduction = 0;
                                const defense = enemy.buffData.defense || 0;
                                let damage = bomb.explosionDamage * (attacker.randomBuffDamageMultiplier || 1);
                                
                                if (enemy.buffData.safetyMechanismActive) {
                                    damageReduction += 0.6;
                                }
                                if (enemy.buffData.damageReduction) {
                                    damageReduction += enemy.buffData.damageReduction;
                                }
                                damageReduction += (enemy.randomBuffDamageReduction || 0);
                                
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                const baseDamage = Math.max(0, (damage - defense) * (1 - damageReduction));
                                
                                // 检查护盾（护盾吸收）- 再扣除护盾值
                                const shieldResultBombExp = applyShieldAbsorption(enemy, baseDamage);
                                // 显示护盾吸收的白色浮动数字
                                if (shieldResultBombExp.shieldDamage > 0) {
                                    showFloatingNumber(enemy.x, enemy.y, `护盾${Math.round(shieldResultBombExp.shieldDamage)}`, '#FFFFFF', 'bottom');
                                    showMessage(`${enemy === gameState.player1 ? '玩家一' : '玩家二'}护盾被炸弹爆炸打破！`, '#ffeb3b');
                                }
                                if (shieldResultBombExp.healthDamage > 0) {
                                    enemy.health = Math.max(0, enemy.health - shieldResultBombExp.healthDamage);
                                    attacker.totalDamageDealt += shieldResultBombExp.healthDamage;
                                    showFloatingNumber(enemy.x, enemy.y, `-${Math.round(shieldResultBombExp.healthDamage)}`, '#ff0000', 'left');
                                }
                            } else {
                                // 应用随机buff伤害加成
                                let damage = bomb.explosionDamage * (attacker.randomBuffDamageMultiplier || 1);
                                let actualDamage = damage;
                                let damageReduction = 0;
                                const defense = enemy.buffData.defense || 0;
                                if (enemy.buffData.safetyMechanismActive) {
                                    damageReduction += 0.6;
                                }
                                if (enemy.buffData.damageReduction) {
                                    damageReduction += enemy.buffData.damageReduction;
                                }
                                // 随机buff免伤
                                damageReduction += (enemy.randomBuffDamageReduction || 0);
                                // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                                if (enemy.buffData.ironfist) {
                                    const hitThreshold = enemy.buffData.ironFistHitThreshold || 4;
                                    const hitsTaken = enemy.buffData.ironFistHitsTaken || 0;
                                    if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                        damageReduction += (enemy.buffData.punchDamageReduction || 0.5);
                                    }
                                    enemy.buffData.ironFistHitsTaken = hitsTaken + 1;
                                }
                                // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                                actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
                                enemy.health = Math.max(0, enemy.health - actualDamage);
                                attacker.totalDamageDealt += actualDamage;
                                showFloatingNumber(enemy.x, enemy.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left');
                                
                                // 连环炸弹觉醒：爆炸伤害到敌方回复生命值
                                if (bomb.chainBombHeal && bomb.chainBombHeal > 0) {
                                    attacker.health = Math.min(attacker.maxHealth, attacker.health + bomb.chainBombHeal);
                                    showFloatingNumber(attacker.x, attacker.y, `+${bomb.chainBombHeal}`, '#00ff00', 'right');
                                }
                                
                                // 检查敌方保底机制触发（不死战士）
                                checkSafetyMechanism(enemy, attacker);
                            }
                        }
                    }
                    
                    gameState.thrownBombs.splice(i, 1);
                }
            }
            
            // 更新定时炸弹
            for (let i = gameState.placedBombs.length - 1; i >= 0; i--) {
                const bomb = gameState.placedBombs[i];
                const attacker = bomb.owner === 'player1' ? gameState.player1 : gameState.player2;
                const enemy = bomb.owner === 'player1' ? gameState.player2 : gameState.player1;
                const timeElapsed = currentTime - bomb.startTime;
                
                if (timeElapsed >= bomb.countdown) {
                    // 爆炸
                    gameState.explosionEffects.push({
                        x: bomb.x,
                        y: bomb.y,
                        maxRadius: bomb.explosionRadius,
                        color: bomb.color,
                        startTime: currentTime,
                        duration: 500
                    });
                    
                    // 爆炸范围内伤害和能量减少
                    const dx = enemy.x - bomb.x;
                    const dy = enemy.y - bomb.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance <= bomb.explosionRadius && enemy.isAlive) {
                        // 检查金盾战神防御形态反弹
                        const isGoldShieldDefense = enemy.buffData.goldshield &&
                                                   enemy.form === 'defense' &&
                                                   gameState.keysPressed.has(enemy === gameState.player1 ? 'KeyF' : 'KeyN');
                        
                        if (isGoldShieldDefense) {
                            // 金盾战神防御形态反弹子弹
                            // 子弹基础速度300，反弹速度210（即0.7倍）
                            const reflectSpeed = 210;
                            const reflectDamage = bomb.explosionDamage * 2;
                            const dx = attacker.x - bomb.x;
                            const dy = attacker.y - bomb.y;
                            const dist = Math.sqrt(dx * dx + dy * dy) || 1;

                            const reflectedProjectile = {
                                x: bomb.x,
                                y: bomb.y,
                                speedX: (dx / dist) * reflectSpeed,
                                speedY: (dy / dist) * reflectSpeed,
                                owner: enemy.id,
                                color: '#FFD700',
                                damage: reflectDamage,
                                isBoomerang: false,
                                isSpear: false,
                                direction: dx > 0 ? 1 : -1,
                                hasReflected: true
                            };
                            gameState.projectiles.push(reflectedProjectile);

                            showMessage(`金盾战神反弹定时炸弹！反弹伤害:${Math.round(reflectDamage)}`, '#FFD700');
                        } else if (enemy.shield) {
                            // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                            let damageReduction = 0;
                            const defense = enemy.buffData.defense || 0;
                            const baseDamage = bomb.explosionDamage;
                            const timedBlastBonus = bomb.timedBlast ? 0.2 : 0;
                            const critPowerBonus = (attacker.randomBuffDamageMultiplier || 1) - 1;
                            const totalMultiplier = 1 + timedBlastBonus + critPowerBonus;
                            let damage = baseDamage * totalMultiplier;
                            
                            if (enemy.buffData.safetyMechanismActive) {
                                damageReduction += 0.6;
                            }
                            if (enemy.buffData.damageReduction) {
                                damageReduction += enemy.buffData.damageReduction;
                            }
                            damageReduction += (enemy.randomBuffDamageReduction || 0);
                            
                            // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                            const finalBaseDamage = Math.max(0, (damage - defense) * (1 - damageReduction));
                            
                            // 检查护盾（护盾吸收）- 再扣除护盾值
                            const shieldResultTimedBomb = applyShieldAbsorption(enemy, finalBaseDamage);
                            if (shieldResultTimedBomb.shieldDamage > 0) {
                                showFloatingNumber(enemy.x, enemy.y, `护盾吸收${Math.round(shieldResultTimedBomb.shieldDamage)}`, '#FFFFFF', 'bottom');
                                showMessage(`${enemy === gameState.player1 ? '玩家一' : '玩家二'}护盾被定时炸弹爆炸打破！`, '#ffeb3b');
                            }
                            if (shieldResultTimedBomb.healthDamage > 0) {
                                enemy.health = Math.max(0, enemy.health - shieldResultTimedBomb.healthDamage);
                                enemy.energy = Math.max(0, enemy.energy - bomb.energyDrain);
                                attacker.totalDamageDealt += shieldResultTimedBomb.healthDamage;
                                showFloatingNumber(enemy.x, enemy.y, `-${Math.round(shieldResultTimedBomb.healthDamage)}`, '#ff0000', 'left');
                                showFloatingNumber(enemy.x, enemy.y - PLAYER_SIZE * 2, `-${bomb.energyDrain}`, '#87CEEB', 'center');
                            }
                        } else {
                            // 定时爆破觉醒：伤害 = 基础伤害 * (1 + 觉醒加成0.2 + 增伤神力0.4)
                            // 增伤神力的随机buff multiplier是1.4，所以额外增伤是0.4
                            const baseDamage = bomb.explosionDamage;
                            const timedBlastBonus = bomb.timedBlast ? 0.2 : 0; // 定时爆破觉醒+20%
                            const critPowerBonus = (attacker.randomBuffDamageMultiplier || 1) - 1; // 增伤神力额外加成
                            const totalMultiplier = 1 + timedBlastBonus + critPowerBonus;
                            let damage = baseDamage * totalMultiplier;

                            let actualDamage = damage;
                            let damageReduction = 0;
                            const defense = enemy.buffData.defense || 0;
                            if (enemy.buffData.safetyMechanismActive) {
                                damageReduction += 0.6;
                            }
                            if (enemy.buffData.damageReduction) {
                                damageReduction += enemy.buffData.damageReduction;
                            }
                            // 随机buff免伤
                            damageReduction += (enemy.randomBuffDamageReduction || 0);
                            // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                            actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
                            enemy.health = Math.max(0, enemy.health - actualDamage);
                            enemy.energy = Math.max(0, enemy.energy - bomb.energyDrain);
                            attacker.totalDamageDealt += actualDamage;
                            showFloatingNumber(enemy.x, enemy.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left');
                            showFloatingNumber(enemy.x, enemy.y - PLAYER_SIZE * 2, `-${bomb.energyDrain}`, '#87CEEB', 'center');

                            // 检查敌方保底机制触发（不死战士）
                            checkSafetyMechanism(enemy, attacker);
                        }
                    }

                    gameState.placedBombs.splice(i, 1);
                }
            }

            // 金盾战神防御形态长按回血逻辑
            // 初始化上一次回血时间和能量消耗追踪
            if (!gameState.player1.lastDefenseHealTime) gameState.player1.lastDefenseHealTime = 0;
            if (!gameState.player2.lastDefenseHealTime) gameState.player2.lastDefenseHealTime = 0;
            if (!gameState.player1.lastEnergyConsumeTime) gameState.player1.lastEnergyConsumeTime = 0;
            if (!gameState.player2.lastEnergyConsumeTime) gameState.player2.lastEnergyConsumeTime = 0;

            // 初始化火之使者的上一次灼烧时间
            if (!gameState.player1.lastFireBurnTime) gameState.player1.lastFireBurnTime = 0;
            if (!gameState.player2.lastFireBurnTime) gameState.player2.lastFireBurnTime = 0;
            if (!gameState.player1.fireBurnCooldownEnd) gameState.player1.fireBurnCooldownEnd = 0;
            if (!gameState.player2.fireBurnCooldownEnd) gameState.player2.fireBurnCooldownEnd = 0;

            // 火之使者：灼烧效果 - 每秒对目标造成灼烧伤害
            // 玩家一的灼烧效果对玩家二
            if (gameState.player1.buffData.fireEnvoy && gameState.player1.isAlive && gameState.player2.isAlive) {
                // 检查cd是否结束
                if (currentTime >= gameState.player1.fireBurnCooldownEnd) {
                    const burnDamage = gameState.player1.buffData.burnDamage || 30;
                    const burnDuration = gameState.player1.buffData.burnDuration || 2000;
                    const burnInterval = 1000; // 每1s扣一次
                    
                    // 检查是否还在灼烧持续时间内
                    if (currentTime - gameState.player1.lastFireBurnTime < burnDuration) {
                        // 在灼烧持续时间内，每秒扣血
                        if (currentTime - gameState.player1.lastFireBurnTime >= burnInterval) {
                            gameState.player2.health = Math.max(0, gameState.player2.health - burnDamage);
                            gameState.player1.totalDamageDealt += burnDamage;
                            gameState.player1.lastFireBurnTime = currentTime;
                        }
                    }
                }
            }

            // 玩家二的灼烧效果对玩家一
            if (gameState.player2.buffData.fireEnvoy && gameState.player2.isAlive && gameState.player1.isAlive) {
                // 检查cd是否结束
                if (currentTime >= gameState.player2.fireBurnCooldownEnd) {
                    const burnDamage = gameState.player2.buffData.burnDamage || 30;
                    const burnDuration = gameState.player2.buffData.burnDuration || 2000;
                    const burnInterval = 1000; // 每1s扣一次
                    
                    // 检查是否还在灼烧持续时间内
                    if (currentTime - gameState.player2.lastFireBurnTime < burnDuration) {
                        // 在灼烧持续时间内，每秒扣血
                        if (currentTime - gameState.player2.lastFireBurnTime >= burnInterval) {
                            gameState.player1.health = Math.max(0, gameState.player1.health - burnDamage);
                            gameState.player2.totalDamageDealt += burnDamage;
                            gameState.player2.lastFireBurnTime = currentTime;
                        }
                    }
                }
            }

            // 玩家一防御形态：每秒消耗10点能量（连续消耗），每秒回复5点生命值
            if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense' &&
                gameState.keysPressed.has('KeyF')) {
                // 获取回复量和能量消耗量（反弹反弹模式：每秒回复8点）
                const healPerSecond = gameState.player1.buffData.defenseHealPerSecond || 5;
                const energyPerSecond = gameState.player1.buffData.defenseEnergyPerSecond || 20;

                // 能量消耗：按帧连续扣除
                const timeSinceLastConsume = currentTime - gameState.player1.lastEnergyConsumeTime;
                if (timeSinceLastConsume > 0) {
                    const energyToConsume = (timeSinceLastConsume / 1000) * energyPerSecond;
                    if (gameState.player1.energy >= energyToConsume) {
                        gameState.player1.energy -= energyToConsume;
                    } else {
                        gameState.player1.energy = 0;
                    }
                    gameState.player1.lastEnergyConsumeTime = currentTime;
                }

                // 生命值回复：每秒回复，累积满1秒才回复
                if (currentTime - gameState.player1.lastDefenseHealTime >= 1000) {
                    gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + healPerSecond);
                    gameState.player1.totalHealed += healPerSecond;
                    gameState.player1.lastDefenseHealTime = currentTime;
                }
            } else {
                // 没有长按时，更新能量消耗追踪时间，避免下次瞬间消耗过多能量
                gameState.player1.lastEnergyConsumeTime = currentTime;
            }

            // 玩家二防御形态：每秒消耗10点能量（连续消耗），每秒回复5点生命值
            if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense' &&
                gameState.keysPressed.has('KeyN')) {
                // 获取回复量和能量消耗量（反弹反弹模式：每秒回复8点）
                const healPerSecond = gameState.player2.buffData.defenseHealPerSecond || 5;
                const energyPerSecond = gameState.player2.buffData.defenseEnergyPerSecond || 20;

                // 能量消耗：按帧连续扣除
                const timeSinceLastConsume = currentTime - gameState.player2.lastEnergyConsumeTime;
                if (timeSinceLastConsume > 0) {
                    const energyToConsume = (timeSinceLastConsume / 1000) * energyPerSecond;
                    if (gameState.player2.energy >= energyToConsume) {
                        gameState.player2.energy -= energyToConsume;
                    } else {
                        gameState.player2.energy = 0;
                    }
                    gameState.player2.lastEnergyConsumeTime = currentTime;
                }

                // 生命值回复：每秒回复，累积满1秒才回复
                if (currentTime - gameState.player2.lastDefenseHealTime >= 1000) {
                    gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + 5);
                    gameState.player2.lastDefenseHealTime = currentTime;
                }
            } else {
                // 没有长按时，更新能量消耗追踪时间，避免下次瞬间消耗过多能量
                gameState.player2.lastEnergyConsumeTime = currentTime;
            }

            // 更新回复效果
            for (let i = gameState.healEffects.length - 1; i >= 0; i--) {
                const effect = gameState.healEffects[i];
                if (currentTime - effect.startTime > effect.duration) {
                    gameState.healEffects.splice(i, 1);
                }
            }

            // 更新爆炸效果
            for (let i = gameState.explosionEffects.length - 1; i >= 0; i--) {
                const explosion = gameState.explosionEffects[i];
                if (currentTime - explosion.startTime > explosion.duration) {
                    gameState.explosionEffects.splice(i, 1);
                }
            }

            // 更新铁拳宗师特效
            for (let i = gameState.ironFistEffects.length - 1; i >= 0; i--) {
                const effect = gameState.ironFistEffects[i];
                if (currentTime - effect.startTime > effect.duration) {
                    gameState.ironFistEffects.splice(i, 1);
                }
            }

            // 炸弹附体（自爆）觉醒：检测并触发自爆
            // 玩家一
            if (gameState.player1.buffData.selfDestruct && gameState.player1.isAlive) {
                checkSelfDestruct(gameState.player1, gameState.player2, currentTime);
            }
            // 玩家二
            if (gameState.player2.buffData.selfDestruct && gameState.player2.isAlive) {
                checkSelfDestruct(gameState.player2, gameState.player1, currentTime);
            }

            // 更新毒效效果
            for (let i = 0; i < gameState.playersList.length; i++) {
                const player = gameState.playersList[i];
                if (!player.isAlive) continue;

                for (let j = player.poisonEffects.length - 1; j >= 0; j--) {
                    const poison = player.poisonEffects[j];
                    const elapsed = currentTime - poison.startTime;

                    if (elapsed >= poison.duration) {
                        player.poisonEffects.splice(j, 1);
                        continue;
                    }

                    // 每秒造成伤害（使用整数秒来计算伤害）
                    const damageTicks = Math.floor(elapsed / 1000);
                    const lastDamageTick = Math.floor((elapsed - deltaTime) / 1000);

                    if (damageTicks > lastDamageTick) {
                        const damage = poison.damagePerSecond;

                        // 检查明哲保身无敌状态
                        if (player.buffData.wisdomActive) {
                            // 明哲保身生效中，不受到伤害
                            continue;
                        }

                        // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤30%
                        let actualDamage = damage;
                        let damageReduction = 0;
                        const defense = player.buffData.defense || 0;
                        if (player.buffData.safetyMechanismActive) {
                            damageReduction += (player.buffData.safetyMechanismDamageReduction || 0.5);
                        }
                        if (player.buffData.damageReduction) {
                            damageReduction += player.buffData.damageReduction;
                        }
                        // 伤害减免上限为100%
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultPoison = applyShieldAbsorption(player, actualDamage);
                        actualDamage = shieldResultPoison.healthDamage;

                        player.health = Math.max(0, player.health - actualDamage);

                        const attacker = poison.attacker === 'player1' ? gameState.player1 : gameState.player2;
                        attacker.totalDamageDealt += actualDamage;
                    }
                }
            }

            // 检测玩家一激光剑对玩家二的伤害
            if (gameState.player1.laserSwordActive && gameState.player2.isAlive) {
                const swordRadius = PLAYER_SIZE * (gameState.player1.buffData.laserSwordRange || 3); // 根据buff设置范围
                const dx = gameState.player2.x - gameState.player1.x;
                const dy = gameState.player2.y - gameState.player1.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                const isSpinningTop = gameState.player1.buffData.spinningTop || false;
                let inAttackRange = false;

                if (isSpinningTop) {
                    // 旋转陀螺模式：检查激光剑当前是否指向玩家二
                    const currentTime = Date.now();
                    const elapsedTime = currentTime - gameState.player1.laserSwordStartTime;
                    const attackDuration = 500; // 激光剑攻击持续500ms
                    const progress = Math.min(elapsedTime / attackDuration, 1);

                    // 计算当前激光剑的角度（旋转一圈）
                    const rotationAngle = progress * Math.PI * 2;
                    const baseAngle = gameState.player1.direction === 1 ? 0 : Math.PI;
                    const currentSwordAngle = baseAngle + rotationAngle;

                    // 计算玩家二相对于玩家一的角度
                    const angleToPlayer = Math.atan2(dy, dx);

                    // 计算激光剑角度与玩家角度的差
                    let angleDiff = angleToPlayer - currentSwordAngle;
                    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
                    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

                    // 激光剑碰撞容差：±30度
                    const angleTolerance = 30 * Math.PI / 180;
                    inAttackRange = distance <= swordRadius && Math.abs(angleDiff) <= angleTolerance;
                } else {
                    // 普通模式：60度范围内，总共120度范围
                    // 计算玩家二相对于玩家一的角度
                    let angleToPlayer = Math.atan2(dy, dx);
                    let player1Angle = Math.atan2(0, gameState.player1.direction); // 玩家一的朝向

                    // 规范化角度差
                    let angleDiff = angleToPlayer - player1Angle;
                    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
                    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

                    const angleInDegrees = Math.abs(angleDiff * 180 / Math.PI);
                    inAttackRange = distance <= swordRadius && angleInDegrees <= 60;
                }

                // 如果玩家二在攻击范围内且未被击中过
                if (inAttackRange && !gameState.player1.laserSwordHitPlayers.has('player2')) {
                    gameState.player1.laserSwordHitPlayers.add('player2');
                    let damage = gameState.player1.buffData.laserSwordDamage || 80;
                    // 应用随机buff伤害加成
                    damage *= (gameState.player1.randomBuffDamageMultiplier || 1);
                    damage += gameState.player1.randomBuffDamageBonus || 0;
                    // 检查暴击（暴击倍率将在命中时应用）
                    const critRate = (gameState.player1.buffData.critRate || 0) + (gameState.player1.randomBuffCritRateBonus || 0);
                    const critMultiplier = gameState.player1.buffData.critMultiplier || 2;
                    const isCrit = Math.random() < critRate;

                    // 检查明哲保身无敌状态
                    if (gameState.player2.buffData.wisdomActive) {
                        // 明哲保身生效中，不受到伤害
                        showMessage(`明哲保身免疫激光剑伤害！`, '#FFD700');
                    } else if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense' && gameState.keysPressed.has('KeyN')) {
                        // 检查金盾战神防御形态
                        // 反弹反弹模式：自身受到0.3倍伤害
                        const selfDamageMultiplier = gameState.player1.buffData.defenseSelfDamageMultiplier || 0.4;
                        const reflectedDamageMultiplier = gameState.player1.buffData.reflectDamageMultiplier || 0.6;
                        const reflectedDamage = damage * reflectedDamageMultiplier;
                        const selfDamage = damage * selfDamageMultiplier;

                        // 检查玩家一是否有保底机制免伤和旋转陀螺免伤
                        let actualReflectedDamage = reflectedDamage;
                        let reflectedDamageReduction = 0;
                        const reflectDefense = gameState.player1.buffData.defense || 0;
                        if (gameState.player1.buffData.safetyMechanismActive) {
                            reflectedDamageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                        }
                        if (gameState.player1.buffData.damageReduction) {
                            reflectedDamageReduction += gameState.player1.buffData.damageReduction;
                        }
                        // 伤害减免上限为100%
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        actualReflectedDamage = Math.max(0, (reflectedDamage - reflectDefense) * Math.max(0, 1 - reflectedDamageReduction));

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultReflect1 = applyShieldAbsorption(gameState.player1, actualReflectedDamage);
                        actualReflectedDamage = shieldResultReflect1.healthDamage;

                        gameState.player1.health = Math.max(0, gameState.player1.health - actualReflectedDamage);
                        gameState.player1.totalDamageDealt += damage;
                        gameState.player2.health = Math.max(0, gameState.player2.health - selfDamage);
                        showMessage(`金盾战神反弹暗影杀手！反弹伤害:${actualReflectedDamage.toFixed(2)}, 自身伤害:${selfDamage.toFixed(2)}`, '#FFD700');
                    } else if (gameState.player2.shield) {
                        // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                        let damageReduction = 0;
                        const defense = gameState.player2.buffData.defense || 0;
                        
                        if (gameState.player2.buffData.safetyMechanismActive) {
                            damageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.6);
                        }
                        if (gameState.player2.buffData.damageReduction) {
                            damageReduction += gameState.player2.buffData.damageReduction;
                        }
                        damageReduction += (gameState.player2.randomBuffDamageReduction || 0);
                        
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        let baseDamage = Math.max(0, (damage - defense) * (1 - damageReduction));
                        
                        // 检查暴击
                        if (isCrit) {
                            baseDamage *= critMultiplier;
                        }
                        
                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultLaser2 = applyShieldAbsorption(gameState.player2, baseDamage);
                        if (shieldResultLaser2.shieldDamage > 0) {
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾吸收${Math.round(shieldResultLaser2.shieldDamage)}`, '#FFFFFF', 'bottom');
                            showMessage('玩家二护盾被激光剑打破！', '#ffeb3b');
                        }
                        if (shieldResultLaser2.healthDamage > 0) {
                            gameState.player2.health = Math.max(0, gameState.player2.health - shieldResultLaser2.healthDamage);
                            gameState.player1.totalDamageDealt += shieldResultLaser2.healthDamage;
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(shieldResultLaser2.healthDamage)}`, '#ff0000', 'left', isCrit);
                        }

                        // 暗影杀手砍中回复20点生命值
                        if (gameState.player1.buffData.lifestealOnHit) {
                            gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + gameState.player1.buffData.lifestealOnHit);
                            // 在暗影杀手（玩家1）右侧显示回复数字动画
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${gameState.player1.buffData.lifestealOnHit}`, '#00FF00', 'right');
                        }
                    } else {
                        // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤20%、金盾战神免伤
                        let actualDamage = damage;
                        let damageReduction = 0;
                        let isSafetyMechanismActive = false;
                        let isSpinningTopActive = false;

                        if (gameState.player2.buffData.safetyMechanismActive) {
                            damageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.5);
                            isSafetyMechanismActive = true;
                        }
                        // 金盾战神防御形态免伤：防御状态0.8倍，长按攻击0.4倍
                        if (gameState.player2.buffData.goldshield && gameState.player2.form === 'defense') {
                            if (gameState.keysPressed.has('KeyN')) {
                                // 长按攻击，只受到0.4倍伤害
                                actualDamage = damage * (gameState.player2.buffData.defenseBlockingDamageMultiplier || 0.4);
                            } else {
                                // 防御状态，只受到0.8倍伤害
                                actualDamage = damage * (gameState.player2.buffData.defenseDamageMultiplier || 0.8);
                            }
                        }
                        if (gameState.player2.buffData.damageReduction) {
                            damageReduction += gameState.player2.buffData.damageReduction;
                            isSpinningTopActive = true;
                        }
                        // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                        if (gameState.player2.buffData.ironfist) {
                            const hitThreshold = gameState.player2.buffData.ironFistHitThreshold || 4;
                            const hitsTaken = gameState.player2.buffData.ironFistHitsTaken || 0;
                            if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                damageReduction += (gameState.player2.buffData.punchDamageReduction || 0.5);
                            }
                            gameState.player2.buffData.ironFistHitsTaken = hitsTaken + 1;
                        }

                        // 获取防御力
                        const defense = gameState.player2.buffData.defense || 0;

                        // 伤害减免上限为100%（适用于非金盾战神情况）
                        if (!(gameState.player2.buffData.goldshield && gameState.player2.form === 'defense')) {
                            // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                            // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                            actualDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
                            if (isCrit) {
                                actualDamage *= critMultiplier;
                            }
                        } else {
                            // 金盾战神防御形态下也需要应用暴击
                            if (isCrit) {
                                actualDamage *= critMultiplier;
                            }
                        }

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultLaser = applyShieldAbsorption(gameState.player2, actualDamage);
                        if (shieldResultLaser.shieldDamage > 0) {
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `护盾吸收${Math.round(shieldResultLaser.shieldDamage)}`, '#FFFFFF', 'bottom');
                        }
                        actualDamage = shieldResultLaser.healthDamage;

                        gameState.player2.health = Math.max(0, gameState.player2.health - actualDamage);
                        gameState.player1.totalDamageDealt += actualDamage;

                        // 显示红色伤害数字在玩家二左侧
                        if (actualDamage > 0) {
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', isCrit);
                        }

                        // 暗影杀手砍中回复20点生命值
                        if (gameState.player1.buffData.lifestealOnHit) {
                            gameState.player1.health = Math.min(gameState.player1.maxHealth, gameState.player1.health + gameState.player1.buffData.lifestealOnHit);
                            // 在暗影杀手（玩家1）右侧显示回复数字动画
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `+${gameState.player1.buffData.lifestealOnHit}`, '#00FF00', 'right');
                        }
                    }
                }
            }

            // 检测玩家二激光剑对玩家一的伤害
            if (gameState.player2.laserSwordActive && gameState.player1.isAlive) {
                const swordRadius = PLAYER_SIZE * (gameState.player2.buffData.laserSwordRange || 3); // 根据buff设置范围
                const dx = gameState.player1.x - gameState.player2.x;
                const dy = gameState.player1.y - gameState.player2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                const isSpinningTop = gameState.player2.buffData.spinningTop || false;
                let inAttackRange = false;

                if (isSpinningTop) {
                    // 旋转陀螺模式：检查激光剑当前是否指向玩家一
                    const currentTime = Date.now();
                    const elapsedTime = currentTime - gameState.player2.laserSwordStartTime;
                    const attackDuration = 500; // 激光剑攻击持续500ms
                    const progress = Math.min(elapsedTime / attackDuration, 1);

                    // 计算当前激光剑的角度（旋转一圈）
                    const rotationAngle = progress * Math.PI * 2;
                    const baseAngle = gameState.player2.direction === 1 ? 0 : Math.PI;
                    const currentSwordAngle = baseAngle + rotationAngle;

                    // 计算玩家一相对于玩家二的角度
                    const angleToPlayer = Math.atan2(dy, dx);

                    // 计算激光剑角度与玩家角度的差
                    let angleDiff = angleToPlayer - currentSwordAngle;
                    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
                    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

                    // 激光剑碰撞容差：±30度
                    const angleTolerance = 30 * Math.PI / 180;
                    inAttackRange = distance <= swordRadius && Math.abs(angleDiff) <= angleTolerance;
                } else {
                    // 普通模式：60度范围内，总共120度范围
                    // 计算玩家一相对于玩家二的角度
                    let angleToPlayer = Math.atan2(dy, dx);
                    let player2Angle = Math.atan2(0, gameState.player2.direction); // 玩家二的朝向

                    // 规范化角度差
                    let angleDiff = angleToPlayer - player2Angle;
                    while (angleDiff > Math.PI) angleDiff -= 2 * Math.PI;
                    while (angleDiff < -Math.PI) angleDiff += 2 * Math.PI;

                    const angleInDegrees = Math.abs(angleDiff * 180 / Math.PI);
                    inAttackRange = distance <= swordRadius && angleInDegrees <= 60;
                }

                // 如果玩家一在攻击范围内且未被击中过
                if (inAttackRange && !gameState.player2.laserSwordHitPlayers.has('player1')) {
                    gameState.player2.laserSwordHitPlayers.add('player1');
                    let damage = gameState.player2.buffData.laserSwordDamage || 80;
                    // 应用随机buff伤害加成
                    damage *= (gameState.player2.randomBuffDamageMultiplier || 1);
                    damage += gameState.player2.randomBuffDamageBonus || 0;
                    // 检查暴击（暴击倍率将在命中时应用）
                    const critRate = (gameState.player2.buffData.critRate || 0) + (gameState.player2.randomBuffCritRateBonus || 0);
                    const critMultiplier = gameState.player2.buffData.critMultiplier || 2;
                    const isCrit = Math.random() < critRate;

                    // 检查金盾战神防御形态
                    if (gameState.player1.buffData.goldshield && gameState.player1.form === 'defense' && gameState.keysPressed.has('KeyF')) {
                        // 直接反弹0.6倍伤害给玩家二，自身受到0.4倍原伤害
                        const reflectedDamage = damage * 0.6;
                        const selfDamage = damage * 0.4;

                        // 检查玩家二是否有保底机制免伤和旋转陀螺免伤
                        let actualReflectedDamage = reflectedDamage;
                        let reflectedDamageReduction = 0;
                        const reflectDefenseP2 = gameState.player2.buffData.defense || 0;
                        if (gameState.player2.buffData.safetyMechanismActive) {
                            reflectedDamageReduction += (gameState.player2.buffData.safetyMechanismDamageReduction || 0.5);
                        }
                        if (gameState.player2.buffData.damageReduction) {
                            reflectedDamageReduction += gameState.player2.buffData.damageReduction;
                        }
                        // 伤害减免上限为100%
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        actualReflectedDamage = Math.max(0, (reflectedDamage - reflectDefenseP2) * Math.max(0, 1 - reflectedDamageReduction));

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultReflectP2 = applyShieldAbsorption(gameState.player2, actualReflectedDamage);
                        actualReflectedDamage = shieldResultReflectP2.healthDamage;

                        gameState.player2.health = Math.max(0, gameState.player2.health - actualReflectedDamage);
                        gameState.player2.totalDamageDealt += damage;
                        gameState.player1.health = Math.max(0, gameState.player1.health - selfDamage);
                        showMessage(`金盾战神反弹暗影杀手！反弹伤害:${actualReflectedDamage.toFixed(2)}, 自身伤害:${selfDamage.toFixed(2)}`, '#FFD700');
                    } else if (gameState.player1.shield) {
                        // 计算基础伤害 - 先扣除防御力和免伤率，再扣除护盾值
                        let damageReduction = 0;
                        const defense = gameState.player1.buffData.defense || 0;
                        
                        if (gameState.player1.buffData.safetyMechanismActive) {
                            damageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                        }
                        if (gameState.player1.buffData.damageReduction) {
                            damageReduction += gameState.player1.buffData.damageReduction;
                        }
                        damageReduction += (gameState.player1.randomBuffDamageReduction || 0);
                        
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        let baseDamage = Math.max(0, (damage - defense) * (1 - damageReduction));
                        
                        // 检查暴击
                        if (isCrit) {
                            baseDamage *= critMultiplier;
                        }
                        
                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultLaserP1 = applyShieldAbsorption(gameState.player1, baseDamage);
                        if (shieldResultLaserP1.shieldDamage > 0) {
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾吸收${Math.round(shieldResultLaserP1.shieldDamage)}`, '#FFFFFF', 'bottom');
                            showMessage('玩家一护盾被激光剑打破！', '#ffeb3b');
                        }
                        if (shieldResultLaserP1.healthDamage > 0) {
                            gameState.player1.health = Math.max(0, gameState.player1.health - shieldResultLaserP1.healthDamage);
                            gameState.player2.totalDamageDealt += shieldResultLaserP1.healthDamage;
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(shieldResultLaserP1.healthDamage)}`, '#ff0000', 'left', isCrit);
                        }

                        // 暗影杀手砍中回复20点生命值
                        if (gameState.player2.buffData.lifestealOnHit) {
                            gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + gameState.player2.buffData.lifestealOnHit);
                            // 在暗影杀手（玩家2）右侧显示回复数字动画
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${gameState.player2.buffData.lifestealOnHit}`, '#00FF00', 'right');
                        }
                    } else {
                        // 检查伤害减免：保底机制免伤60%、旋转陀螺免伤30%
                        let actualDamage = damage;
                        let damageReduction = 0;
                        let isSafetyMechanismActive = false;
                        let isSpinningTopActive = false;

                        if (gameState.player1.buffData.safetyMechanismActive) {
                            damageReduction += (gameState.player1.buffData.safetyMechanismDamageReduction || 0.6);
                            isSafetyMechanismActive = true;
                        }

                        if (gameState.player1.buffData.damageReduction) {
                            damageReduction += gameState.player1.buffData.damageReduction;
                            isSpinningTopActive = true;
                        }
                        // 铁拳宗师防御被动：每受到4次攻击，第5次只受50%伤害
                        if (gameState.player1.buffData.ironfist) {
                            const hitThreshold = gameState.player1.buffData.ironFistHitThreshold || 4;
                            const hitsTaken = gameState.player1.buffData.ironFistHitsTaken || 0;
                            if (hitsTaken > 0 && hitsTaken % hitThreshold === 0) {
                                damageReduction += (gameState.player1.buffData.punchDamageReduction || 0.5);
                            }
                            gameState.player1.buffData.ironFistHitsTaken = hitsTaken + 1;
                        }

                        // 获取防御力
                        const defenseP1 = gameState.player1.buffData.defense || 0;

                        // 伤害减免上限为100%
                        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
                        // 如果是暴击，暴击伤害 = 基础伤害 * 暴击倍率
                        actualDamage = Math.max(0, (damage - defenseP1) * Math.max(0, 1 - damageReduction));
                        if (isCrit) {
                            actualDamage *= critMultiplier;
                        }

                        // 护盾吸收：先扣除护盾再扣除生命值
                        const shieldResultLaserP1b = applyShieldAbsorption(gameState.player1, actualDamage);
                        if (shieldResultLaserP1b.shieldDamage > 0) {
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `护盾吸收${Math.round(shieldResultLaserP1b.shieldDamage)}`, '#FFFFFF', 'bottom');
                        }
                        actualDamage = shieldResultLaserP1b.healthDamage;

                        gameState.player1.health = Math.max(0, gameState.player1.health - actualDamage);
                        gameState.player2.totalDamageDealt += actualDamage;

                        // 显示红色伤害数字在玩家一左侧
                        if (actualDamage > 0) {
                            showFloatingNumber(gameState.player1.x, gameState.player1.y, `-${Math.round(actualDamage)}`, '#ff0000', 'left', isCrit);
                        }

                        // 暗影杀手砍中回复20点生命值
                        if (gameState.player2.buffData.lifestealOnHit) {
                            gameState.player2.health = Math.min(gameState.player2.maxHealth, gameState.player2.health + gameState.player2.buffData.lifestealOnHit);
                            // 在暗影杀手（玩家2）右侧显示回复数字动画
                            showFloatingNumber(gameState.player2.x, gameState.player2.y, `+${gameState.player2.buffData.lifestealOnHit}`, '#00FF00', 'right');
                        }
                    }
                }
            }
            
            // 更新UI
            updateUI();
            
            // 绘制游戏
            drawGame();
            
            // 检查游戏结束
            if (gameState.player1.health <= 0 && gameState.player1.isAlive) {
                gameState.player1.isAlive = false;
                endGame('玩家二获胜！');
            } else if (gameState.player2.health <= 0 && gameState.player2.isAlive) {
                gameState.player2.isAlive = false;
                endGame('玩家一获胜！');
            }
            
            requestAnimationFrame(gameLoop);
        }

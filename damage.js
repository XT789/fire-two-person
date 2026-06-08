        // 伤害计算函数 - 处理各种伤害减免机制
        // 公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
        // 暴击伤害 = 基础伤害 * 暴击倍率
        // 护盾吸收：先扣除护盾再扣除生命值
        function applyDamageMechanics(targetId, damage, attackerId, isCrit = false, critMultiplier = 2) {
            const target = gameState[targetId];
            const attacker = gameState[attackerId];

            if (!target || !attacker) return { finalDamage: damage, shieldDamage: 0, healthDamage: damage };

            // 最终阶段伤害+30%
            if (attacker.buffData.finalPhaseDamageBoost) {
                damage *= 1.3;
            }

            let damageReduction = 0;

            // 安全机制伤害减免（60%）- 只有激活时才生效
            if (target.buffData.safetyMechanism && target.buffData.safetyMechanismActive) {
                damageReduction += (target.buffData.safetyMechanismDamageReduction || 0.6);
            }

            // 基础伤害减免
            if (target.buffData.damageReduction) {
                damageReduction += target.buffData.damageReduction;
            }

            // 随机buff伤害减免
            damageReduction += (target.randomBuffDamageReduction || 0);

            // 自爆伤害减免
            if (target.buffData.selfDestructActive) {
                damageReduction += (target.buffData.selfDestructDamageReduction || 0.4);
            }

            // 铁拳宗师特殊减免 - 每受3次攻击，第4次只受50%伤害
            if (target.buffData.ironfist) {
                target.buffData.ironFistHitsTaken++;
                if (target.buffData.ironFistHitsTaken > target.buffData.ironFistHitThreshold) {
                    damageReduction += (target.buffData.punchDamageReduction || 0.5);
                    target.buffData.ironFistHitsTaken = 0;
                }
            }

            // 获取目标防御力（金盾战神防御形态使用defenseDefense属性）
            const defense = target.buffData.defense || 0;

            // 应用伤害减免公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
            let baseDamage = Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));

            // 暴击伤害 = 基础伤害 * 暴击倍率
            if (isCrit) {
                baseDamage *= critMultiplier;
            }

            // 护盾吸收：先扣除护盾再扣除生命值
            let shieldDamage = 0;
            let healthDamage = baseDamage;

            if (target.shield > 0) {
                const maxShield = GAME_CONFIG.MAX_SHIELD || 100;
                const currentShield = Math.min(target.shield || 0, maxShield);
                shieldDamage = Math.min(currentShield, baseDamage);
                target.shield = Math.max(0, currentShield - shieldDamage);
                healthDamage = baseDamage - shieldDamage;

                if (target.shield <= 0) {
                    target.shield = 0;
                    target.shieldBrokenTime = Date.now();
                }
            }

            return { finalDamage: healthDamage, shieldDamage: shieldDamage, healthDamage: healthDamage };
        }

        // 简化版的伤害计算函数（不处理护盾，用于需要单独处理护盾的情况）
        function calculateBaseDamage(targetId, damage, attackerId) {
            const target = gameState[targetId];
            const attacker = gameState[attackerId];

            if (!target || !attacker) return damage;

            let damageReduction = 0;

            // 安全机制伤害减免（60%）- 只有激活时才生效
            if (target.buffData.safetyMechanism && target.buffData.safetyMechanismActive) {
                damageReduction += (target.buffData.safetyMechanismDamageReduction || 0.6);
            }

            // 基础伤害减免
            if (target.buffData.damageReduction) {
                damageReduction += target.buffData.damageReduction;
            }

            // 随机buff伤害减免
            damageReduction += (target.randomBuffDamageReduction || 0);

            // 自爆伤害减免
            if (target.buffData.selfDestructActive) {
                damageReduction += (target.buffData.selfDestructDamageReduction || 0.4);
            }

            // 铁拳宗师特殊减免 - 每受3次攻击，第4次只受50%伤害
            if (target.buffData.ironfist) {
                target.buffData.ironFistHitsTaken++;
                if (target.buffData.ironFistHitsTaken > target.buffData.ironFistHitThreshold) {
                    damageReduction += (target.buffData.punchDamageReduction || 0.5);
                    target.buffData.ironFistHitsTaken = 0;
                }
            }

            // 获取目标防御力（金盾战神防御形态使用defenseDefense属性）
            const defense = target.buffData.defense || 0;

            // 应用伤害减免公式：基础伤害 =（原伤害 - 防御力）*（1 - 免伤率）
            return Math.max(0, (damage - defense) * Math.max(0, 1 - damageReduction));
        }

        // 处理护盾吸收的函数 - 先计算基础伤害，再扣除护盾，最后扣血
        function applyShieldAbsorption(target, baseDamage) {
            let shieldDamage = 0;
            let healthDamage = baseDamage;

            if (target.shield > 0) {
                const maxShield = GAME_CONFIG.MAX_SHIELD || 100;
                const currentShield = Math.min(target.shield || 0, maxShield);
                shieldDamage = Math.min(currentShield, baseDamage);
                target.shield = Math.max(0, currentShield - shieldDamage);
                healthDamage = baseDamage - shieldDamage;

                if (target.shield <= 0) {
                    target.shield = 0;
                    target.shieldBrokenTime = Date.now();
                    showMessage('护盾破碎！', '#ffeb3b');
                }
            }

            return { shieldDamage, healthDamage };
        }

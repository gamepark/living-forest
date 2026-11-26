import { LivingForestRules } from '@gamepark/living-forest/LivingForestRules'
import { Resource } from '@gamepark/living-forest/material/Resource'
import { PlayerState } from '@gamepark/living-forest/rules/helper/PlayerState'
import { RuleId } from '@gamepark/living-forest/rules/RuleId'
import { PlayMoveButton, useLegalMoves, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { isStartRule, MaterialMove } from '@gamepark/rules-api'
import { Trans, useTranslation } from 'react-i18next'
import { ResourceCount } from './ResourceCount'

export const AttractAnimalsHeader = () => {
  const legalMoves = useLegalMoves<MaterialMove>()
  const pass = legalMoves.find((move) => isStartRule(move) && move.id === RuleId.Action)
  const { t } = useTranslation()
  const rules = useRules<LivingForestRules>()!
  const player = usePlayerId()
  const activePlayer = rules.getActivePlayer()!
  const name = usePlayerName(activePlayer)
  if (player !== activePlayer) {
    return <>{t('header.attract-animal', { player: name })}</>
  }
  // The player may pass once an animal is attracted: read it from the state, the legal moves are empty during animations
  const canPass = new PlayerState(rules.game, activePlayer).getSpent(Resource.Sun) > 0
  return (
    <Trans i18nKey={canPass ? 'header.attract-animal-pass' : 'header.attract-animal.me'}>
      <PlayMoveButton move={pass}/>
      <ResourceCount resource={Resource.Sun}/>
    </Trans>
  )
}

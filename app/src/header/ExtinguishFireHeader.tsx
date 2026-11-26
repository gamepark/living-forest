import { LivingForestRules } from '@gamepark/living-forest/LivingForestRules'
import { Resource } from '@gamepark/living-forest/material/Resource'
import { PlayerState } from '@gamepark/living-forest/rules/helper/PlayerState'
import { RuleId } from '@gamepark/living-forest/rules/RuleId'
import { PlayMoveButton, useLegalMoves, usePlayerId, usePlayerName, useRules } from '@gamepark/react-game'
import { isStartRule, MaterialMove } from '@gamepark/rules-api'
import { Trans, useTranslation } from 'react-i18next'
import { ResourceCount } from './ResourceCount'

export const ExtinguishFireHeader = () => {
  const { t } = useTranslation()
  const legalMoves = useLegalMoves<MaterialMove>()
  const pass = legalMoves.find((move) => isStartRule(move) && move.id === RuleId.Action)
  const rules = useRules<LivingForestRules>()!
  const player = usePlayerId()
  const activePlayer = rules.getActivePlayer()!
  const name = usePlayerName(activePlayer)
  // The player may pass once a Fire is put out: read it from the state, the legal moves are empty during animations
  const canPass = new PlayerState(rules.game, activePlayer).getSpent(Resource.Drop) > 0
  if (player !== activePlayer) {
    return <>{t(canPass ? 'header.extinguish-fire' : 'header.extinguish-fire.must', { player: name })}</>
  }
  return (
    <Trans i18nKey={canPass ? 'header.extinguish-fire-pass.me' : 'header.extinguish-fire.me'}>
      <PlayMoveButton move={pass}/>
      <ResourceCount resource={Resource.Drop}/>
    </Trans>
  )
}

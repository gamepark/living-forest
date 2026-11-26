import { css } from '@emotion/react'
import { LivingForestRules } from '@gamepark/living-forest/LivingForestRules'
import { Resource } from '@gamepark/living-forest/material/Resource'
import { PlayerState } from '@gamepark/living-forest/rules/helper/PlayerState'
import { useRules } from '@gamepark/react-game'
import { ResourceImage } from '../material/description/help/GuardianAnimalCardHelp'

/**
 * What the active player can still spend of a resource, followed by its icon.
 * It must stay inline: the texts are post-processed to wrap an icon and what is written against it in `<nobr>`, and
 * a block there sends the rest of the run (a closing parenthesis) to a second line, which the header bar clips.
 */
export const ResourceCount = ({ resource }: { resource: Resource }) => {
  const rules = useRules<LivingForestRules>()!
  const player = rules.getActivePlayer()
  if (player === undefined) return null
  return (
    <>
      {new PlayerState(rules.game, player).getResources(resource)}
      <span css={iconCss(ResourceImage[resource])}/>
    </>
  )
}

const iconCss = (image: string) => css`
  display: inline-block;
  height: 1em;
  width: 1em;
  vertical-align: -0.15em;
  background: url(${image}) center / contain no-repeat;
`

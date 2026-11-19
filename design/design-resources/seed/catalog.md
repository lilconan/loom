# seed 컴포넌트 목록 (seed-design/css 3.2.1)

이 목록은 `seed/css/all.css`에서 기계적으로 뽑았다. **여기 없는 `seed-` 클래스는 존재하지 않는다.** 지어내면 스타일이 빠진 채 조용히 깨진다.

## 쓰는 법

- 클래스는 `seed-<컴포넌트>__<슬롯>--<축>_<값>` 모양이다. 슬롯이 없는 컴포넌트는 루트가 `seed-<컴포넌트>`, 슬롯이 있으면 루트가 `seed-<컴포넌트>__root`다.
- **단독 축과 조합을 둘 다 건다.** 조합(`--size_large-layout_withText`)은 단독(`--size_large`)을 대신하지 않는다. 하나만 걸면 높이·테두리·글자 크기가 빠진다.
  예: `<button class="seed-action-button seed-action-button--variant_brandSolid seed-action-button--size_large seed-action-button--size_large-layout_withText">시작하기</button>`
- 슬롯에 모디파이어를 걸 때는 같은 요소에 베이스 슬롯 클래스도 함께 건다.
- 강조 버튼(`brandSolid`, `criticalSolid`)은 화면당 하나만 쓴다.
- 레이아웃과 여백은 토큰으로 쓴다: 간격 `var(--seed-dimension-x1)`(4px)~`x16`, 화면 좌우 여백 `var(--seed-dimension-spacing-x-global-gutter)`, 모서리 `var(--seed-radius-r1)`~`r6`·`var(--seed-radius-full)`.
- 색은 의미 토큰만 쓴다: 배경 `--seed-color-bg-layer-default`·`-basement`·`-floating`, `--seed-color-bg-neutral-weak`, `--seed-color-bg-brand-solid`, 글자 `--seed-color-fg-neutral`·`-muted`·`-subtle`·`--seed-color-fg-brand`, 선 `--seed-color-stroke-neutral-muted`·`-weak`. 16진수 색을 직접 쓰지 않는다.
- 글자는 `seed-text` 컴포넌트(`--textStyle_t5Bold` 등)나 `var(--seed-font-size-t1)`~`t14`, `var(--seed-font-weight-bold)`로 쓴다. 화면 제목은 `textStyle_screenTitle`.

## 컴포넌트 99종

### accordion
- 루트: `seed-accordion__root`
- 슬롯 `__description` 축: size = large | medium | responsive
- 슬롯 `__item` 축: variant = inline | separated
- 슬롯 `__prefix` 축: size = large | medium | responsive
- 루트 조합(3): `variant_separated-size_large`, `variant_separated-size_medium`, `variant_separated-size_responsive`
- 슬롯 `__suffixIcon` 축: size = large | medium | responsive
- 슬롯 `__title` 축: size = large | medium | responsive
- 슬롯 `__trigger` 축: size = large | medium | responsive; variant = inline | separated
- 슬롯: `__body`, `__content`, `__description`, `__header`, `__item`, `__prefix`, `__suffixIcon`, `__title`, `__trigger`

### action-button
- 루트: `seed-action-button`
- 루트 축: size = large | medium | small | xsmall; variant = brandOutline | brandSolid | criticalSolid | ghost | neutralOutline | neutralSolid | neutralWeak
- 루트 조합(8): `size_large-layout_iconOnly`, `size_large-layout_withText`, `size_medium-layout_iconOnly`, `size_medium-layout_withText`, `size_small-layout_iconOnly`, `size_small-layout_withText`, `size_xsmall-layout_iconOnly`, `size_xsmall-layout_withText`

### alert-dialog
- 슬롯 `__backdrop` 축: skipAnimation = false
- 슬롯 `__content` 축: skipAnimation = false
- 슬롯: `__backdrop`, `__content`, `__description`, `__footer`, `__header`, `__positioner`, `__title`

### app-bar-main
- 루트: `seed-app-bar-main__root`
- 루트 축: theme = android | cupertino; tone = layer | transparent
- 슬롯 `__subtitle` 축: layout = withSubtitle; tone = layer | transparent
- 슬롯 `__title` 축: layout = titleOnly | withSubtitle; tone = layer | transparent
- 슬롯: `__subtitle`, `__title`

### app-bar
- 루트: `seed-app-bar__root`
- 슬롯 `__background` 축: tone = layer
- 슬롯 `__icon` 축: theme = android | cupertino; tone = layer | transparent
- 슬롯 `__iconButton` 축: theme = android | cupertino
- 슬롯 `__left` 축: theme = android
- 루트 축: theme = android | cupertino; tone = transparent
- 슬롯 `__textButton` 축: theme = cupertino; tone = layer | transparent
- 슬롯: `__background`, `__icon`, `__iconButton`, `__left`, `__right`, `__textButton`, `__textButtonLabel`

### app-screen
- 루트: `seed-app-screen__root`
- 슬롯 `__dim` 축: transitionStyle = fadeFromBottomAndroid | fadeIn | slideFromRightIOS
- 슬롯 `__edge` 축: theme = android
- 슬롯 `__layer` 축: layerOffsetBottom = safeArea; layerOffsetTop = appBar | safeArea; transitionStyle = fadeFromBottomAndroid | slideFromRightIOS
- 슬롯 `__layer` 조합(4): `tone_transparent-gradient_true`, `tone_transparent-gradient_true-layerOffsetTop_appBar`, `tone_transparent-gradient_true-layerOffsetTop_none`, `tone_transparent-gradient_true-layerOffsetTop_safeArea`
- 루트 축: theme = android | cupertino; transitionStyle = fadeFromBottomAndroid | fadeIn | slideFromRightIOS
- 슬롯: `__dim`, `__edge`, `__layer`

### article
- 루트: `seed-article`

### aspect-ratio
- 루트: `seed-aspect-ratio`

### attachment-input-item
- 루트: `seed-attachment-input-item__root`
- 슬롯 `__actionButton` 축: type = general | image
- 슬롯 `__backdrop` 축: type = image
- 슬롯 `__badge` 축: type = image
- 슬롯 `__badgeLabel` 축: type = image
- 슬롯 `__metadata` 축: type = general | image
- 슬롯 `__name` 축: type = general
- 루트 축: type = general | image
- 슬롯 `__size` 축: type = general
- 슬롯 `__thumbnail` 축: type = general | image
- 슬롯: `__actionButton`, `__backdrop`, `__badge`, `__badgeLabel`, `__image`, `__metadata`, `__name`, `__removeButton`, `__size`, `__thumbnail`

### attachment-input-trigger
- 루트: `seed-attachment-input-trigger__root`
- 슬롯: `__icon`, `__itemCount`, `__itemCountArea`, `__maxItemCount`

### attachment-input
- 루트: `seed-attachment-input__root`
- 슬롯 `__container` 축: extendSafeAreaX = true
- 슬롯 `__dropzone` 축: extendSafeAreaX = true
- 루트 축: extendSafeAreaX = true
- 슬롯: `__container`, `__dropzone`, `__dropzoneLabel`, `__itemGroup`

### avatar-stack
- 루트: `seed-avatar-stack__root`
- 슬롯 `__item` 축: size = 108 | 20 | 24 | 36 | 42 | 48 | 56 | 64 | 80 | 96
- 슬롯: `__item`

### avatar
- 루트: `seed-avatar__root`
- 슬롯 `__badge` 축: badgeMask = circle; size = 108 | 20 | 24 | 36 | 42 | 48 | 56 | 64 | 80 | 96
- 루트 축: badgeMask = circle | flower | none | shield; size = 108 | 20 | 24 | 36 | 42 | 48 | 56 | 64 | 80 | 96
- 슬롯: `__badge`, `__fallback`, `__image`

### badge
- 루트: `seed-badge__root`
- 슬롯 `__action` 축: size = large | medium
- 슬롯 `__prefix` 축: size = large | medium
- 루트 축: size = large | medium; variant = outline | solid | weak
- 루트 조합(18): `tone_brand-variant_outline`, `tone_brand-variant_solid`, `tone_brand-variant_weak`, `tone_critical-variant_outline`, `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_outline`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_neutral-variant_outline`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak` …
- 슬롯: `__action`, `__label`, `__prefix`

### bottom-sheet-handle
- 루트: `seed-bottom-sheet-handle__root`
- 슬롯: `__touchArea`

### bottom-sheet
- 슬롯 `__backdrop` 축: skipAnimation = false
- 슬롯 `__content` 축: skipAnimation = false
- 슬롯 `__header` 축: headerAlign = center | left
- 슬롯 `__title` 축: headerAlign = center | left
- 슬롯: `__backdrop`, `__body`, `__closeButton`, `__content`, `__description`, `__footer`, `__header`, `__positioner`, `__title`

### box
- 루트: `seed-box`

### callout
- 루트: `seed-callout__root`
- 슬롯 `__closeButton` 축: tone = critical | informative | magic | neutral | positive | warning
- 슬롯 `__description` 축: tone = critical | informative | magic | neutral | positive | warning
- 슬롯 `__link` 축: tone = critical | informative | magic | neutral | positive | warning
- 루트 축: tone = critical | informative | magic | neutral | positive | warning
- 슬롯 `__title` 축: tone = critical | informative | magic | neutral | positive | warning
- 슬롯: `__closeButton`, `__content`, `__description`, `__link`, `__title`

### checkbox-group
- 루트: `seed-checkbox-group`

### checkbox
- 루트: `seed-checkbox__root`
- 슬롯 `__label` 축: size = large | medium; weight = bold | regular
- 루트 축: size = large | medium
- 슬롯: `__label`

### checkmark
- 루트: `seed-checkmark__root`
- 슬롯 `__icon` 축: variant = ghost | square
- 슬롯 `__icon` 조합(8): `size_large-variant_ghost`, `size_large-variant_square`, `size_medium-variant_ghost`, `size_medium-variant_square`, `variant_ghost-tone_brand`, `variant_ghost-tone_neutral`, `variant_square-tone_brand`, `variant_square-tone_neutral`
- 루트 축: size = large | medium; variant = ghost | square
- 루트 조합(4): `variant_ghost-tone_brand`, `variant_ghost-tone_neutral`, `variant_square-tone_brand`, `variant_square-tone_neutral`
- 슬롯: `__icon`

### chip-tabs
- 루트: `seed-chip-tabs__root`
- 슬롯 `__carousel` 축: contentLayout = fill
- 슬롯 `__carouselCamera` 축: contentLayout = fill
- 슬롯 `__content` 축: extendSafeAreaX = true
- 슬롯 `__list` 축: extendSafeAreaX = true; size = large | medium; stickyList = true
- 루트 축: contentLayout = fill | hug; extendSafeAreaX = true; stickyList = true
- 슬롯 `__trigger` 축: size = large | medium; variant = neutralOutline | neutralSolid
- 슬롯: `__carousel`, `__carouselCamera`, `__content`, `__list`, `__trigger`

### chip
- 루트: `seed-chip__root`
- 슬롯 `__label` 축: size = large | medium | small; variant = outlineStrong | outlineWeak | solid
- 슬롯 `__prefixIcon` 축: size = large | medium | small; variant = outlineStrong | outlineWeak | solid
- 루트 축: size = large | medium | small; variant = outlineStrong | outlineWeak | solid
- 루트 조합(6): `size_large-layout_iconOnly`, `size_large-layout_withText`, `size_medium-layout_iconOnly`, `size_medium-layout_withText`, `size_small-layout_iconOnly`, `size_small-layout_withText`
- 슬롯 `__suffixIcon` 축: size = large | medium | small; variant = outlineStrong | outlineWeak | solid
- 슬롯: `__label`, `__prefixAvatar`, `__prefixIcon`, `__suffixIcon`

### consistent-width
- 루트: `seed-consistent-width`

### content-placeholder
- 루트: `seed-content-placeholder__root`
- 슬롯: `__asset`

### content-scale
- 루트: `seed-content-scale`

### contextual-floating-button
- 루트: `seed-contextual-floating-button`
- 루트 축: layout = iconOnly | withText; variant = layer | solid

### count
- 루트: `seed-count`

### date-picker
- 루트: `seed-date-picker__root`
- 슬롯 `__month` 축: visibleRange = continuous
- 슬롯 `__months` 축: visibleRange = twoMonths
- 슬롯 `__weekday` 축: visibleRange = week
- 슬롯 `__weekdayRow` 축: visibleRange = continuous
- 슬롯 `__wheelView` 축: visibleRange = week
- 슬롯: `__continuousContent`, `__continuousScroll`, `__continuousSpacer`, `__dateButton`, `__dateCell`, `__dateContent`, `__emptyCell`, `__grid`, `__header`, `__headerChevron`, `__headerLabel`, `__liveRegion`, `__month`, `__monthColumn`, `__monthLabel`, `__months`, `__navigation`, `__navigationButton`, `__twoMonthHeader`, `__twoMonthLabel`, `__twoMonthNavigationButton`, `__weekRow`, `__weekday`, `__weekdayRow`, `__wheelContainer`, `__wheelPopover`, `__wheelPositioner`, `__wheelView`, `__yearColumn`

### dialog
- 슬롯 `__content` 축: size = large | medium
- 슬롯: `__backdrop`, `__body`, `__closeButton`, `__content`, `__description`, `__footer`, `__header`, `__positioner`, `__title`

### field-label
- 루트: `seed-field-label__root`
- 루트 축: weight = bold | medium
- 슬롯: `__indicatorIcon`, `__indicatorText`

### field
- 루트: `seed-field__root`
- 슬롯: `__characterCount`, `__characterCountArea`, `__description`, `__errorMessage`, `__footer`, `__header`, `__maxCharacterCount`

### floating-action-button
- 루트: `seed-floating-action-button__root`
- 슬롯 `__icon` 축: extended = false | true
- 슬롯 `__label` 축: extended = false
- 루트 축: extended = false | true
- 슬롯: `__icon`, `__label`

### footer
- 슬롯 `__linkText` 축: size = large | medium
- 슬롯: `__linkText`

### grid
- 루트: `seed-grid`

### help-bubble
- 슬롯: `__arrow`, `__arrowTip`, `__body`, `__closeButton`, `__content`, `__description`, `__positioner`, `__title`

### icon
- 루트: `seed-icon`

### identity-placeholder
- 루트: `seed-identity-placeholder__root`
- 슬롯: `__image`

### image-frame-icon
- 루트: `seed-image-frame-icon`

### image-frame-indicator
- 루트: `seed-image-frame-indicator`

### image-frame-reaction-button
- 루트: `seed-image-frame-reaction-button__root`
- 슬롯: `__fillIcon`, `__lineIcon`

### image-frame
- 루트: `seed-image-frame__root`
- 루트 축: stroke = true
- 슬롯: `__content`, `__fallback`

### input-button
- 루트: `seed-input-button__root`
- 슬롯 `__button` 축: size = large | medium | responsive
- 슬롯 `__clearButton` 축: size = large | medium | responsive
- 슬롯 `__placeholder` 축: size = large | medium | responsive
- 슬롯 `__prefixIcon` 축: size = large | medium | responsive
- 슬롯 `__prefixText` 축: size = large | medium | responsive
- 루트 축: size = large | medium | responsive
- 슬롯 `__suffixIcon` 축: size = large | medium | responsive
- 슬롯 `__suffixText` 축: size = large | medium | responsive
- 슬롯 `__value` 축: size = large | medium | responsive
- 슬롯: `__button`, `__clearButton`, `__placeholder`, `__prefixIcon`, `__prefixText`, `__suffixIcon`, `__suffixText`, `__value`

### layout
- 루트: `seed-layout__root`
- 슬롯 `__content` 축: density = low | medium
- 슬롯: `__content`

### list-header
- 루트: `seed-list-header`
- 루트 축: variant = boldSolid | mediumWeak

### list-item
- 루트: `seed-list-item__root`
- 슬롯 `__content` 축: highlighted = true
- 슬롯: `__content`, `__detail`, `__prefix`, `__suffix`, `__title`

### loading-indicator
- 루트: `seed-loading-indicator`

### manner-temp
- 루트: `seed-manner-temp`
- 루트 축: level = l1 | l10 | l2 | l3 | l4 | l5 | l6 | l7 | l8 | l9

### manner-temp-badge
- 루트: `seed-manner-temp-badge`
- 루트 축: level = l1 | l10 | l2 | l3 | l4 | l5 | l6 | l7 | l8 | l9

### menu-item
- 루트: `seed-menu-item__root`
- 슬롯 `__description` 축: size = medium | responsive | small
- 슬롯 `__label` 축: size = medium | responsive | small; tone = critical | neutral
- 루트 축: size = medium | responsive | small; tone = critical | neutral
- 슬롯: `__body`, `__description`, `__label`

### menu-sheet-item
- 루트: `seed-menu-sheet-item__root`
- 슬롯 `__content` 축: labelAlign = center | left
- 슬롯 `__label` 축: tone = critical | neutral
- 루트 축: labelAlign = center; tone = critical | neutral
- 슬롯: `__content`, `__description`, `__label`

### menu-sheet
- 슬롯 `__backdrop` 축: skipAnimation = false
- 슬롯 `__content` 축: skipAnimation = false
- 슬롯: `__backdrop`, `__closeButton`, `__content`, `__description`, `__footer`, `__group`, `__header`, `__list`, `__positioner`, `__title`

### menu
- 슬롯 `__content` 축: size = medium | responsive | small
- 슬롯 `__groupLabel` 축: size = medium | responsive | small
- 슬롯: `__content`, `__group`, `__groupLabel`, `__positioner`, `__scrollArea`

### notification-badge
- 루트: `seed-notification-badge`
- 루트 축: size = large | small

### notification-badge-positioner
- 루트: `seed-notification-badge-positioner`
- 루트 축: attach = icon | text
- 루트 조합(4): `size_large-attach_icon`, `size_large-attach_text`, `size_small-attach_icon`, `size_small-attach_text`

### page-banner
- 루트: `seed-page-banner__root`
- 슬롯 `__button` 조합(11): `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_magic-variant_weak`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak`, `tone_positive-variant_solid`, `tone_positive-variant_weak`, `tone_warning-variant_solid`, `tone_warning-variant_weak`
- 슬롯 `__closeButton` 조합(11): `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_magic-variant_weak`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak`, `tone_positive-variant_solid`, `tone_positive-variant_weak`, `tone_warning-variant_solid`, `tone_warning-variant_weak`
- 슬롯 `__description` 조합(11): `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_magic-variant_weak`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak`, `tone_positive-variant_solid`, `tone_positive-variant_weak`, `tone_warning-variant_solid`, `tone_warning-variant_weak`
- 루트 축: extendSafeAreaX = true
- 루트 조합(11): `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_magic-variant_weak`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak`, `tone_positive-variant_solid`, `tone_positive-variant_weak`, `tone_warning-variant_solid`, `tone_warning-variant_weak`
- 슬롯 `__title` 조합(11): `tone_critical-variant_solid`, `tone_critical-variant_weak`, `tone_informative-variant_solid`, `tone_informative-variant_weak`, `tone_magic-variant_weak`, `tone_neutral-variant_solid`, `tone_neutral-variant_weak`, `tone_positive-variant_solid`, `tone_positive-variant_weak`, `tone_warning-variant_solid`, `tone_warning-variant_weak`
- 슬롯: `__body`, `__button`, `__closeButton`, `__content`, `__description`, `__title`

### pagination-button
- 루트: `seed-pagination-button`

### pagination-page-item
- 루트: `seed-pagination-page-item`

### popover
- 슬롯: `__body`, `__closeButton`, `__content`, `__description`, `__footer`, `__header`, `__positioner`, `__title`

### prefix-icon
- 루트: `seed-prefix-icon`

### progress-circle
- 루트: `seed-progress-circle__root`
- 루트 축: size = 24 | 40; tone = brand | neutral | staticWhite
- 슬롯: `__range`, `__track`

### pull-to-refresh
- 루트: `seed-pull-to-refresh__root`
- 슬롯: `__indicator`

### quantity-picker
- 루트: `seed-quantity-picker__root`
- 슬롯 `__decrementButton` 축: size = large | medium | small
- 슬롯 `__decrementIcon` 축: size = large | medium | small
- 슬롯 `__divider` 축: size = large | medium | small
- 슬롯 `__incrementButton` 축: size = large | medium | small
- 슬롯 `__incrementIcon` 축: size = large | medium | small
- 루트 축: layout = fill; size = large | medium | small
- 슬롯 `__valueDisplay` 축: size = large | medium | small
- 슬롯: `__decrementButton`, `__decrementIcon`, `__divider`, `__incrementButton`, `__incrementIcon`, `__valueDisplay`, `__valueDisplayPlaceholder`, `__valueDisplayText`

### radio-group
- 루트: `seed-radio-group`

### radio
- 루트: `seed-radio__root`
- 슬롯 `__label` 축: size = large | medium; weight = bold | regular
- 루트 축: size = large | medium
- 슬롯: `__label`

### radiomark
- 루트: `seed-radiomark__root`
- 슬롯 `__icon` 축: size = large | medium; tone = brand | neutral
- 루트 축: size = large | medium; tone = brand | neutral
- 슬롯: `__icon`

### reaction-button
- 루트: `seed-reaction-button`
- 루트 축: size = small | xsmall

### scale-feedback
- 루트: `seed-scale-feedback`

### scroll-fog
- 루트: `seed-scroll-fog`
- 루트 축: hideScrollBar = true

### search-input
- 루트: `seed-search-input__root`
- 슬롯: `__clearButton`, `__value`

### segmented-control
- 루트: `seed-segmented-control__root`
- 슬롯: `__indicator`, `__item`

### segmented-text-input
- 루트: `seed-segmented-text-input__root`
- 슬롯 `__caret` 축: size = large | medium
- 루트 축: size = large | medium
- 슬롯 `__separator` 축: size = large | medium
- 슬롯 `__staticText` 축: size = large | medium
- 슬롯 `__suffix` 축: size = large | medium
- 슬롯 `__value` 축: size = large | medium
- 슬롯 `__valueSizer` 축: size = large | medium
- 슬롯: `__caret`, `__dot`, `__dots`, `__placeholder`, `__segment`, `__separator`, `__staticText`, `__suffix`, `__value`, `__valueContainer`, `__valueSizer`

### select-box-checkmark
- 루트: `seed-select-box-checkmark__root`
- 슬롯: `__icon`

### select-box-group
- 루트: `seed-select-box-group`

### select-box
- 루트: `seed-select-box__root`
- 슬롯 `__content` 축: layout = horizontal | vertical
- 슬롯 `__trigger` 축: layout = horizontal | vertical
- 슬롯: `__body`, `__content`, `__description`, `__footer`, `__label`, `__trigger`

### select-item
- 루트: `seed-select-item__root`
- 슬롯 `__description` 축: size = large | medium | responsive
- 슬롯 `__indicator` 축: size = large | medium | responsive
- 슬롯 `__label` 축: size = large | medium | responsive
- 슬롯 `__prefixIcon` 축: size = large | medium | responsive
- 루트 축: size = large | medium | responsive
- 슬롯: `__body`, `__description`, `__indicator`, `__label`, `__prefixIcon`

### select-trigger
- 루트: `seed-select-trigger__root`
- 슬롯 `__placeholder` 축: size = large | medium | responsive
- 슬롯 `__prefixIcon` 축: size = large | medium | responsive
- 루트 축: size = large | medium | responsive
- 슬롯 `__suffixIcon` 축: size = large | medium | responsive
- 슬롯 `__value` 축: size = large | medium | responsive
- 슬롯: `__placeholder`, `__prefixIcon`, `__suffixIcon`, `__value`

### select
- 슬롯 `__groupLabel` 축: size = large | medium | responsive
- 슬롯: `__content`, `__group`, `__groupLabel`, `__positioner`, `__scrollArea`

### side-navigation-inset
- 루트: `seed-side-navigation-inset`

### side-navigation-menu-item
- 루트: `seed-side-navigation-menu-item__root`
- 슬롯: `__label`, `__panel`, `__prefixIcon`, `__suffixIcon`

### side-navigation
- 루트: `seed-side-navigation__root`
- 루트 축: tone = neutral
- 슬롯: `__content`, `__footer`, `__group`, `__groupLabel`, `__header`, `__trigger`

### side-panel
- 슬롯 `__content` 축: size = large | medium | small
- 슬롯: `__backdrop`, `__body`, `__closeButton`, `__content`, `__description`, `__footer`, `__header`, `__positioner`, `__title`

### skeleton
- 루트: `seed-skeleton`
- 루트 축: radius = 0 | 16 | 8 | full; tone = magic | neutral

### slider-marker
- 루트: `seed-slider-marker`
- 루트 축: align = center | end | start

### slider-tick
- 루트: `seed-slider-tick`
- 루트 축: weight = thick | thin

### slider
- 루트: `seed-slider__root`
- 슬롯: `__control`, `__markers`, `__range`, `__thumb`, `__track`, `__valueIndicatorArrow`, `__valueIndicatorArrowTip`, `__valueIndicatorRoot`

### snackbar-region
- 루트: `seed-snackbar-region`

### snackbar
- 루트: `seed-snackbar__root`
- 슬롯 `__prefixIcon` 축: variant = critical | default | positive
- 슬롯: `__actionButton`, `__content`, `__message`, `__prefixIcon`

### suffix-icon
- 루트: `seed-suffix-icon`

### switch
- 루트: `seed-switch__root`
- 슬롯 `__label` 축: size = 16 | 24 | 32
- 루트 축: size = 16 | 24 | 32
- 슬롯: `__label`

### switchmark
- 루트: `seed-switchmark__root`
- 루트 축: size = 16 | 24 | 32; tone = brand | neutral
- 슬롯 `__thumb` 축: size = 16 | 24 | 32; tone = brand | neutral
- 슬롯: `__thumb`

### tabs
- 루트: `seed-tabs__root`
- 슬롯 `__carousel` 축: contentLayout = fill
- 슬롯 `__carouselCamera` 축: contentLayout = fill
- 슬롯 `__content` 축: extendSafeAreaX = true
- 슬롯 `__indicator` 축: triggerLayout = fill | hug
- 슬롯 `__list` 축: extendSafeAreaX = true; size = medium | small; stickyList = true; triggerLayout = fill | hug
- 슬롯 `__list` 조합(2): `triggerLayout_fill-extendSafeAreaX_true`, `triggerLayout_hug-extendSafeAreaX_true`
- 루트 축: contentLayout = fill | hug; extendSafeAreaX = true; size = medium | small; stickyList = true
- 슬롯 `__trigger` 축: size = medium | small; triggerLayout = fill | hug
- 슬롯: `__carousel`, `__carouselCamera`, `__content`, `__indicator`, `__list`, `__trigger`

### tag-group-item
- 루트: `seed-tag-group-item__root`
- 슬롯 `__label` 축: size = t2 | t3 | t4; tone = brand | neutral | neutralSubtle; weight = bold | regular
- 루트 축: size = t2 | t3 | t4; tone = brand | neutral | neutralSubtle; weight = bold | regular
- 슬롯: `__label`

### tag-group
- 루트: `seed-tag-group__root`
- 루트 축: truncate = false | true
- 루트 조합(3): `size_t2-truncate_false`, `size_t3-truncate_false`, `size_t4-truncate_false`
- 슬롯 `__separator` 축: size = t2 | t3 | t4; truncate = false
- 슬롯: `__separator`

### text
- 루트: `seed-text`
- 루트 축: maxLines = multi | none | single; textDecorationLine = line-through | none | underline; textStyle = articleBody | articleNote | screenTitle | t10Bold | t10Medium | t10Regular | t10StaticBold | t10StaticMedium | t10StaticRegular | t11Bold | t11Medium | t11Regular | t11StaticBold | t11StaticMedium | t11StaticRegular | t12Bold | t12Medium | t12Regular | t12StaticBold | t12StaticMedium | t12StaticRegular | t13Bold | t13Medium | t13Regular | t13StaticBold | t13StaticMedium | t13StaticRegular | t14Bold | t14Medium | t14Regular | t14StaticBold | t14StaticMedium | t14StaticRegular | t1Bold | t1Medium | t1Regular | t1StaticBold | t1StaticMedium | t1StaticRegular | t2Bold | t2Medium | t2Regular | t2StaticBold | t2StaticMedium | t2StaticRegular | t3Bold | t3Medium | t3Regular | t3StaticBold | t3StaticMedium | t3StaticRegular | t4Bold | t4Medium | t4Regular | t4StaticBold | t4StaticMedium | t4StaticRegular | t5Bold | t5Medium | t5Regular | t5StaticBold | t5StaticMedium | t5StaticRegular | t6Bold | t6Medium | t6Regular | t6StaticBold | t6StaticMedium | t6StaticRegular | t7Bold | t7Medium | t7Regular | t7StaticBold | t7StaticMedium | t7StaticRegular | t8Bold | t8Medium | t8Regular | t8StaticBold | t8StaticMedium | t8StaticRegular | t9Bold | t9Medium | t9Regular | t9StaticBold | t9StaticMedium | t9StaticRegular

### text-input
- 루트: `seed-text-input__root`
- 슬롯 `__prefixIcon` 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 슬롯 `__prefixText` 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 루트 축: variant = outline | underline
- 루트 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 슬롯 `__suffixIcon` 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 슬롯 `__suffixText` 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 슬롯 `__value` 축: size = large | medium | responsive; variant = underline
- 슬롯 `__value` 조합(6): `variant_outline-size_large`, `variant_outline-size_medium`, `variant_outline-size_responsive`, `variant_underline-size_large`, `variant_underline-size_medium`, `variant_underline-size_responsive`
- 슬롯: `__prefixIcon`, `__prefixText`, `__suffixIcon`, `__suffixText`, `__value`

### time-picker
- 루트: `seed-time-picker__root`
- 슬롯: `__hourColumn`, `__item`, `__minuteColumn`, `__periodColumn`

### toggle-button
- 루트: `seed-toggle-button`
- 루트 축: size = small | xsmall; variant = brandSolid | neutralWeak

### wheel-picker
- 루트: `seed-wheel-picker__root`
- 슬롯 `__itemLabel` 축: size = medium | small
- 루트 축: size = medium | small
- 슬롯: `__column`, `__columns`, `__item`, `__itemLabel`, `__scrollFog`, `__selectionIndicator`

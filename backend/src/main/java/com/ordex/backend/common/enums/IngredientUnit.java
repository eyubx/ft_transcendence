package com.ordex.backend.common.enums;

/**
 * Units an ingredient can be measured in.
 *
 * <p>The constants intentionally keep the wire values that the frontend already
 * sends ("kg", "g", "L", "ml", "pcs"), so this enum is a constraint, not a
 * breaking API change.</p>
 */
public enum IngredientUnit {
    kg,
    g,
    L,
    ml,
    pcs
}

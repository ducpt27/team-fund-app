import React, { memo, useCallback } from "react";
import { FlatList } from "react-native";
import { styles } from "../styles";
import type { Item } from "../types";
import ModernGridItem from "./ModernGridItem";

const Grid = memo(
  ({ data, columns = 4 }: { data: Item[]; columns?: number }) => {
    const keyExtractor = useCallback((it: Item) => it.key, []);
    const renderItem = useCallback(
      ({ item }: { item: Item }) => <ModernGridItem item={item} />,
      []
    );
    return (
      <FlatList
        data={data}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        numColumns={columns}
        columnWrapperStyle={styles.columnWrapper}
        scrollEnabled={false}
      />
    );
  }
);
Grid.displayName = "Grid";
export default Grid;

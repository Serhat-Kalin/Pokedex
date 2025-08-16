function getPokemonTypeColorClass(type) {
    switch(type) {
      case 'grass':
        return 'bgColorGreen';
      case 'fire':
        return 'bgColorRed';
      case 'water':
        return 'bgColorBlue';
      case 'bug':
        return 'bgColorLightGreen';
      case 'normal':
        return 'bgColorGrey';
      case 'poison':
        return 'bgColorPurple';
      case 'electric':
        return 'bgColorYellow';
      case 'ground':
        return 'bgColorBrown';
      case 'fairy':
        return 'bgColorPink';
      default:
        return 'bgColorDefault';
    }
  }
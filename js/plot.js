class Plot {
  /**
   * plot clas that handles the SVG visualizations of the model
   * @class
   */
  constructor(datapoint) {
    /**
     * because of how the data is structured in the model we need here a way to 
     * transform in datapoints that are better readable for d3js
     * therefore we extract all the attributes of the object and we transform
     * it into an dummy object with arrays that can be used within d3js
     */
    this.date_format = '%Y-%m-%d %H:00';
    this.date_to_string = d3.timeFormat(this.date_format);
    this.global_median = {};//{...this.empty_object}
    this.chart;
    this.data = [];
    this.filter = [];

    this.pies_1;
    this.pies_2;

    this.bar_chart;
    this.previous_data = []
    this.init_chart();
    this.init_pies();
    this.init_bar_chart();
  }


  /**
   * @returns {Object} the dimension by which the visualization can be shown
   */
  get_dims() {
    return {
      w: document.getElementById('chart').getBoundingClientRect().width,
      h: innerHeight - 100
    }
  }

  /**
   * initialize bar chart according to c3.js standards
   */
  init_bar_chart() {
    this.bar_chart = c3.generate({
      bindto: '#bar-chart',
      size: {
        width: this.get_dims().w * 0.95,
        height: this.get_dims().h * 0.75
      },
      padding: {
        top: 75,
        right: 75,
        bottom: 75,
        left: 75
      },
      data: {
        json: {},
        type: 'bar',
        order: null,
      },
      color: {
        pattern: ['#00f', '#f00']
      },
      axis: {
        rotated: true,
        x: {
          type: 'category',
        },
        y: {
          tick: {
            format: d => { return Math.abs(d) }
          }
        }
      },
      tooltip: {
        format: {
          title: (x, index) => {
            return 'agent ' + this.previous_data[index].id + ' | ' + this.previous_data[index].behavior
          },
          value: (value, ratio, id, index) => {
            return Math.abs(value)
          }
        },

      },
      legend: {
        show: false
      },
      grid: {
        y: {
          lines: [{ value: 0 }]
        }
      },
      transition: {
        duration: null
      },
      onresize: () => {
        this.bar_chart.resize({
          width: this.get_dims().w * 0.95,
          height: this.get_dims().h * 0.75
        })
      }
    })
  }

  /**
   * initialize pie chart according to c3.js standards
   */
  init_pies() {
    this.pies_1 = c3.generate({
      bindto: '#pie-1',
      size: {
        width: this.get_dims().w / 2.3,
        height: this.get_dims().w / 2.3
      },
      padding: {
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      },
      data: {
        columns: [],
        type: 'pie'
      },
      color: {
        pattern: ['#fff', '#f00', '#00f', '#ccc']
      },
      transition: {
        duration: null
      },
      onresize: () => {
        this.pies_1.resize({
          width: this.get_dims().w / 2.3,
          height: this.get_dims().w / 2.3
        })
      }
    })
    this.pies_2 = c3.generate({
      bindto: '#pie-2',
      size: {
        width: this.get_dims().w / 2.3,
        height: this.get_dims().w / 2.3
      },
      padding: {
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      },
      data: {
        columns: [],
        type: 'pie'
      },
      color: {
        pattern: ['#fff', '#f00', '#00f', '#ccc']
      },
      transition: {
        duration: null
      },
      onresize: () => {
        this.pies_2.resize({
          width: this.get_dims().w / 2.3,
          height: this.get_dims().w / 2.3
        })
      }
    })
  }

  /**
   * initialize chart according to c3.js standards
   */
  init_chart() {
    this.chart = c3.generate({
      bindto: '#chart',
      size: {
        width: this.get_dims().w * 0.95,
        height: this.get_dims().h * 0.95
      },
      padding: {
        top: 20,
        right: 75,
        bottom: 20,
        left: 75
      },
      data: {
        x: 'date',
        columns: [],
        axes: {
          swapped: 'y2',
          brute_force: 'y2'
        },
        types: {
          swapped: 'scatter',
          brute_force: 'scatter'
        }
      },
      axis: {
        x: {
          type: 'timeseries',
          tick: {
            format: this.date_format,
            multiline: true,
            count: 10
          },
        },
        y2: {
          show: true,
          label: {
            text: 'swapped || brute force',
            position: 'outer-middle'
          },
          padding: {
            top: 100,
            bottom: 100
          }
        }
      },
      subchart: {
        show: true
      },
      point: {
        r: 2,
        focus: {
          expand: {
            r: 5
          }
        }
      },
      transition: {
        duration: null
      },
      onresize: () => {
        this.chart.resize({
          width: this.get_dims().w * 0.95,
          height: this.get_dims().h * 0.95
        })
      }
    })
  }
  /**
   * updates the main chart data
   * @param {Array} data Agents data
   */
  update_chart(data) {
    this.data = data;
    // console.log(data);
    const median = this.get_median_values(data);
    // console.log(this.data);
    this.chart.load({
      columns: this.parse_data(median)
    });
  }

  /**
   * updates the pie chart data
   * @param {Array} data Agents data
   */
  update_pies(data) {
    // // here we alter the bar informing how many agents are working resting etc.
    // // console.log(this.agents);

    const agents_decisions = []
    for (const name of DECISIONS) {
      const result = data.filter(result => result.decision === name).length
      agents_decisions.push([name].concat(result));
    }
    this.pies_1.load({
      columns: agents_decisions
    })


    const agents_tasks = [];
    for (const name of TASK_NAMES) {
      const result = data.filter(result => result.task === name).length;
      agents_tasks.push([name].concat(result));
    }
    this.pies_2.load({
      columns: agents_tasks
    })
  }

  /**
   * updates the bar chart data
   * @param {Array} data Agents data
   */
  update_bar_chart(data) {
    this.bar_chart.load({
      json: data,
      keys: {
        x: 'id', // it's possible to specify 'x' when category axis
        value: ['value_1', 'value_2'],
      },
      unload: this.previous_data
    })

    this.previous_data = data;
  }

  /**
   * returns the median values of a the various attributes of the agents
   * @param {Array} arr agents data with the various attributes
   * @returns {Array}
   */
  get_median_values(arr) {
    // const 
    const median = { date: arr[0].memories.parsed_clock };
    const divider = arr.length;
    const attrs = Object.keys(arr[0].memories);
    // extract memories
    const memories = arr.map(value => value.memories);
    for (const attr of attrs) {
      let tmp_1 = memories[0][attr];
      // let sum;
      if (typeof tmp_1[0] === 'string') {
        continue;
      } else if (typeof tmp_1[0] === 'boolean') {
        for (let i = 1; i < memories.length; i++) {
          const memory = memories[i][attr];
          tmp_1 = tmp_1.map((num, idx) => this.bool_to_number(num) + this.bool_to_number(memory[idx]));
        }
      } else if (typeof tmp_1[0] === 'number') {
        for (let i = 1; i < memories.length; i++) {
          const memory = memories[i][attr];
          tmp_1 = tmp_1.map((num, idx) => num + memory[idx]);
        }
      } else {
        continue;
      }
      if (attr !== 'swapped' && attr !== 'brute_force') {
        tmp_1 = tmp_1.map(value => value / divider);
      }
      median[attr] = tmp_1;
    }
    return median;
  }
  /**
   * parses an Object of agents attributes into an Array for readability in c3.js
   * @param {Object} obj 
   * @returns {Array}
   */
  parse_data(obj) {
    // console.log(obj);
    const values = [];
    const dates = []
    Object.keys(obj).forEach(key => {
      if (key !== 'date') {
        const arr = [...obj[key]];
        arr.unshift(key);
        values.push(arr);
      } else {
        let arr = [...obj[key]];
        arr.unshift('date');
        values.push(arr);
      }
    })
    return values
  }
  /**
   * converts a boolean to a binary representation
   * @param {Boolean} bool 
   * @returns {Number}
   */
  bool_to_number(bool) {
    return bool ? 1 : 0;
  }

  /**
   * Show hide chart
   */
  toggle() {
    console.log('toggle');
    this.chart.toggle();
  }



  /**
   * shorthand function to create a d3.js object
   * @param {HTMLElement} pointer html element to attach the c3.js SVG elements
   * @param {Number} w width
   * @param {Number} h height
   * @returns {Object} d3js Object to bind to the input element
   */
  create_d3_obj(pointer, w, h) {
    return d3.select(pointer).append('svg').attr('width', w).attr('height', h)
  }

  /**
   * @returns {Number} width of the canvas
   */
  canvas_w() {
    const info = document.getElementById('info-window');
    const w = info.getBoundingClientRect().width;
    console.log(w);
    return innerWidth - w;
  };

  /**
   * @returns {Number} height of the canvas
   */
  canvas_h() {
    const footer = document.getElementById('footer');
    const h = footer.getBoundingClientRect().height;
    return innerHeight - h;
  }
}
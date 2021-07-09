class Memory {
  /**
   * @class
   * @param {Object} memory object containing the initial status of the agent.data_point
   */
  constructor(memory) {
    // console.log(memory);
    this.memory = {};
    // make memory blueprint
    Object.keys(memory).forEach(key => {
      const data = memory[key];
      if (typeof data === 'number' || typeof data === 'boolean') {
        this.memory[key] = [];
      } else if (key === 'preferences') {
        Object.keys(data).forEach(task => {
          const preferences = data[task];
          Object.keys(preferences).forEach(inner_key => {
            const inner_el = preferences[inner_key];
            if (typeof inner_el === 'number' && inner_key !== 'completed' && inner_key !== 'forget_rate') {
              this.memory[task + '_' + inner_key] = [];
            }
          })
        })
      } else {
        this.memory[key] = [];
      }
    })
  }

  /**
   * adds a datapoint to the memory of the agent
   * @param {Object} memory data_point passed from the agent class
   */
  add_memory(memory) {
    Object.keys(memory).forEach(key => {
      const data = memory[key];
      if (key === 'preferences') {
        Object.keys(data).forEach(task => {
          const preferences = data[task];
          Object.keys(preferences).forEach(inner_key => {
            const index = this.get_index(task + '_' + inner_key);
            const inner_el = preferences[inner_key];
            if (index !== null) this.memory[index].push(inner_el)
          })
        })
      } else {
        const index = this.get_index(key);
        if (index !== null) this.memory[index].push(data);

      }
    })

    // we need to update the slider in the index.html
    const array_name = Object.keys(this.memory)[0];
    const array_length = this.memory[array_name].length;
    const time_slider = document.getElementById('time-slider')
    time_slider.setAttribute('max', array_length);
  }
  /**
   * returns an index give a key
   * @param {String} key query
   * @returns {Number}
   */
  get_index(key) {
    let index = null;
    Object.keys(this.memory).forEach(item => {
      if (item === key) {
        index = key;
      }
    })
    return index;
  }
  /**
   * returns a snapshot of the memories of an agentt
   * @param {Number} filter how much memories need to be filtered 
   * @returns {Object} either the full memory or just a snapshot
   */
  get_memories(filter) {
    if (typeof filter === 'string') return this.memory;
    else return this.filter_memories(filter)
  }
  /**
   * returns a snapshot of memories
   * @param {Number} filter 
   * @returns {Object}
   */
  filter_memories(filter) {
    const result = {};
    const slice = 20;

    let begin = filter - slice;
    let end = filter;

    if (filter <= slice) begin = filter + slice;

    Object.keys(this.memory).forEach(key => {
      result[key] = this.memory[key].slice(0, end);
    })

    const last_idx = result.parsed_clock.length - 1;
    const last_date = result.parsed_clock[last_idx];

    const h = last_date.getHours();
    const d = last_date.getDate();
    const m = last_date.getMonth() + 1;
    const y = last_date.getFullYear();

    const current_year = new Date().getFullYear();

    set_date(y - current_year, m, d, h);

    return result
  }
}
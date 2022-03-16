# [Iris_Model](https://commoning.rocks/models/IrisModel/)

## Description

This model was developed to observe the fluctuation in stress within a community that adhere to two different paradigms in the economy of community maintenance and care: `time spending` and `time accumulate`.
this two modes of time management refer to two different philosophies of how communities want to deal with the distribution of task among the commoners. In `time spending` also known as time banking each commoner is given an amountof hours he needs to spend every month in the maintenace of the community, for example each memeber of the community might have to submit 5 - 15 hours of their free time to the care and maintenace of the community. Opposed to such time economy the time spending works by rewarding the agents for caring for the community. In this scenario each commoner is rewarded some free time for every care and maintenance task he takes. The commoner can than use the their awarded free time to rest and skip a task, in the other scenario the agent can only rest when he has alredy finished all the monthly hours he has to spend for the community.
The model has 4 areas of task regarding the main community needs we observed during the workshops we did with real commoners:

`food department management` = care of the food stockpile

`kitchen maintenance` = cooking, cleaning, etc.

`social work` = child care, elderly care, etc.

`facility duties` = repair and maintenance of the infrastructure

Each task has a value that is inverse proportional to the commonners preference for such task.
Each task has urgency and whenever it reaches zero the task itself notifies the commoners of that it needs to be taken care of.

This starts a decison meking process in which the agents according to their behavior decide whether they execute the task `work`, they `swap` it for another task or whether they decide to `rest` and skip the duty. The model provides the possibility to design four types of commoner behavior, such behaviour influences the way the commoner decides during the decision making process. The four attributes taken in consideration are:

`curiosity` = the tendency to execute always a different task

`perfectionism` = tendency to repeat the same task to maximize the skill

`endurance` = tendency to avoid rest

`goodwill` = tendency to execute the least liked task

This four attributes that are assigned to each agent with values between 0 to 1 determine how the agent will decide when presented with a task. For example an agent that has perfectionism set to 1 will tend to work when asked to do the task he already did and swap or rest in any other case.

## RUN THROUGH

> describe each step from start to simulation end

## TO DO:

- [x] Add time `spending-model` to agent.js decision:
  - [x] update behavior.js with `decide_2` method
  - [x] agent should stop working when he used all the time
  - [x] add traits that make an agent decide whether he uses all his credit up or if he uses it during the month
- [x] Add `time-spending` to task.js
  - [x] remove `update_value()` method
  - [x] remove `time_coins`

### DEPRECATED ⤵️

## Usage

1. Clone the model using the download button up there ↗️

   1. copy the path to your clipboard

   2. open terminal on your computer 💻 (you can find the terminal in utilities folder 📁 of your mac)

   3. if you have `git` already installed than skip to point **4**, else download git [here](https://git-scm.com/download/mac)

   4. in the terminal type

      ```bash
      $ cd pathTo/theDirectory
      # first we choose in which directory we want to save our model
      # it also possible to just type "cd" and drag and drop the folder
      # where you want the model to be saved onto the terminal

      $ git clone https://github.com/commoningtoys/Iris_Model.git
      # the url may change in the future therefore copy it
      # from the "clone or download" window on the github page
      ```

2. after that you need to download all the branches 🎋

   ```bash
   $ git branch -a
       * master
         remotes/origin/HEAD -> origin/master
         remotes/origin/all-capitalist
         remotes/origin/all-curious
         remotes/origin/all-geniesser
         remotes/origin/all-perfectionist
         remotes/origin/master
         remotes/origin/minimum-wage
         remotes/origin/old-model

   # we need to create local branches that track also the remote branches
   # to do this we create new local branches with the name matching the remote branches
   # this is done by using the "git checkout" command followed by the branch name

   $ git checkout all-capitalist
       Branch 'all-capitalist' set up to track remote branch 'all-capitalist' from 'origin'.
       Switched to a new branch 'all-capitalist'

   # we need to do this for all the branches
   ```

3. open the model with your favorite code editor

4. depending on the editor (VS Code and Atom have built in server) you may need to install [MAMP](https://www.mamp.info/en/downloads/#mac)

   1. if using MAMP make sure that the root folder is linked to the folder were your model is. To do this go to MAMP ➡️ preferences ➡️ web server and drag and drop the folder where the model is to the **document root**

5. open the browser and if using MAMP go to `localhost:8888`, if using VS Code or Atom run the built in server.

6. Now the model should be running on your browser BRAVO! 👍 👏

7. to switch between the various settings of the model you will need to switch between different branches 🎋. In the terminal use the followings commands

   ```bash
   $ git checkout branch-name
   # available branches:
   # minimum-wage      | this branch sets a minimum wage the agents
   # all-capitalist    | a model with only capitalist agents
   # all-perfectionist | a model with only perfectionist agents
   # all-curious       | a model with only curious agents
   # all-geniesser     | a model with only geniesser agents

   # to see which branches are on your machine
   $ git branch
         all-capitalist
         all-curious
         all-geniesser
         all-perfectionist
       * master # the * tells you on which branch you are currently on
         minimum-wage
         old-model
   ```

8. refresh your browser to see the new model running
